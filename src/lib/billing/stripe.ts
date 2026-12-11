import "server-only";
import Stripe from "stripe";
import { PLAN_BY_ID, type PlanId } from "@/lib/plans";
import { promoPrice, type Promo } from "@/lib/promo";
import { supabaseAdmin } from "@/lib/supabase/server";

export type Cycle = "mensuel" | "annuel";

let stripe: Stripe | null = null;
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  stripe ??= new Stripe(key);
  return stripe;
}

export const paymentsEnabled = () => Boolean(process.env.STRIPE_SECRET_KEY);

const lookupKey = (plan: PlanId, cycle: Cycle) => `peaussibility_${plan}_${cycle}`;

/**
 * Renvoie le prix Stripe d'une formule. Les produits et prix sont créés automatiquement
 * au premier achat à partir de lib/plans.ts : rien à configurer à la main dans Stripe.
 */
export async function priceFor(plan: Exclude<PlanId, "gratuit">, cycle: Cycle): Promise<string> {
  const s = getStripe()!;
  const key = lookupKey(plan, cycle);
  const found = await s.prices.list({ lookup_keys: [key], active: true, limit: 1 });
  if (found.data[0]) return found.data[0].id;
  const def = PLAN_BY_ID[plan];
  const amount = cycle === "annuel" ? def.yearly : def.monthly;
  if (amount == null) throw new Error("Formule sans option annuelle");
  const products = await s.products.search({ query: `metadata['plan']:'${plan}'` }).catch(() => null);
  const productId =
    products?.data[0]?.id ??
    (await s.products.create({ name: `Peaussibility ${def.name}`, description: def.tagline, metadata: { plan } })).id;
  const price = await s.prices.create({
    product: productId,
    currency: "eur",
    unit_amount: Math.round(amount * 100),
    recurring: { interval: cycle === "annuel" ? "year" : "month" },
    lookup_key: key,
    tax_behavior: "inclusive",
    metadata: { plan, cycle },
  });
  return price.id;
}

/** Coupon Stripe de l'offre en cours (créé au premier paiement), ou null. */
export async function couponFor(promo: Promo | null, cycle: Cycle): Promise<string | null> {
  const reduced = promoPrice(promo, cycle);
  if (!promo || reduced == null) return null;
  const def = PLAN_BY_ID.premium;
  const normal = cycle === "annuel" ? def.yearly! : def.monthly;
  const off = Math.round((normal - reduced) * 100);
  if (off <= 0) return null;
  const s = getStripe()!;
  const id = `peaussibility_${promo.id}_${cycle}`.replace(/[^a-zA-Z0-9_-]/g, "_");
  try {
    return (await s.coupons.retrieve(id)).id;
  } catch {
    const c = await s.coupons.create({
      id,
      name: promo.name,
      amount_off: off,
      currency: "eur",
      ...(promo.keep === "toujours" ? { duration: "forever" as const } : { duration: "repeating" as const, duration_in_months: promo.keep }),
    });
    return c.id;
  }
}

/** Retrouve ou crée la fiche client Stripe d'une personne. */
export async function customerFor(userId: string, email: string | undefined): Promise<string> {
  const db = supabaseAdmin()!;
  const { data } = await db.from("accounts").select("stripe_customer_id").eq("id", userId).maybeSingle();
  if (data?.stripe_customer_id) return data.stripe_customer_id;
  const customer = await getStripe()!.customers.create({ email, metadata: { user_id: userId } });
  await db.from("accounts").upsert({ id: userId, email, stripe_customer_id: customer.id, updated_at: new Date().toISOString() });
  return customer.id;
}

export interface PlanState {
  plan: PlanId;
  status: string | null;
  cycle: Cycle | null;
  periodEnd: string | null;
  cancelAtPeriodEnd: boolean;
}

const ACTIVE = new Set(["active", "trialing", "past_due"]);

/**
 * Lit l'abonnement directement chez Stripe et le recopie dans la base.
 * Appelé au retour du paiement, sur la page Mon compte, et quand l'information a plus d'une heure.
 */
export async function syncPlan(userId: string): Promise<PlanState> {
  const db = supabaseAdmin();
  const empty: PlanState = { plan: "gratuit", status: null, cycle: null, periodEnd: null, cancelAtPeriodEnd: false };
  if (!db) return empty;
  const { data: acc } = await db.from("accounts").select("*").eq("id", userId).maybeSingle();
  const s = getStripe();
  if (!acc?.stripe_customer_id || !s) return empty;

  const subs = await s.subscriptions.list({ customer: acc.stripe_customer_id, status: "all", limit: 10 });
  const sub = subs.data.find((x) => ACTIVE.has(x.status));
  const item = sub?.items.data[0];
  const meta = item?.price.metadata.plan ?? sub?.metadata.plan;
  const plan: PlanId = meta === "pro" ? "pro" : "premium";
  const state: PlanState = {
    plan: sub ? plan : "gratuit",
    status: sub?.status ?? null,
    cycle: sub ? ((item?.price.metadata.cycle as Cycle) ?? (item?.price.recurring?.interval === "year" ? "annuel" : "mensuel")) : null,
    periodEnd: item?.current_period_end ? new Date(item.current_period_end * 1000).toISOString() : null,
    cancelAtPeriodEnd: Boolean(sub?.cancel_at_period_end),
  };
  await db
    .from("accounts")
    .update({
      plan: state.plan,
      plan_status: state.status,
      plan_cycle: state.cycle,
      current_period_end: state.periodEnd,
      plan_checked_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);
  return state;
}

/** Formule de la personne, depuis la base (rafraîchie chez Stripe si l'info a plus d'une heure). */
export async function planOf(userId: string): Promise<PlanId> {
  const db = supabaseAdmin();
  if (!db) return "gratuit";
  const { data } = await db.from("accounts").select("plan, plan_checked_at, stripe_customer_id").eq("id", userId).maybeSingle();
  if (!data) return "gratuit";
  const stale = !data.plan_checked_at || Date.now() - new Date(data.plan_checked_at).getTime() > 3600_000;
  if (stale && data.stripe_customer_id && paymentsEnabled()) {
    try {
      return (await syncPlan(userId)).plan;
    } catch {}
  }
  return (data.plan as PlanId) ?? "gratuit";
}
