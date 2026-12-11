import { NextResponse } from "next/server";
import { couponFor, customerFor, getStripe, priceFor, type Cycle } from "@/lib/billing/stripe";
import { activePromo } from "@/lib/promo";
import { currentUser } from "@/lib/supabase/server";

/** Crée la page de paiement Stripe pour une formule. */
export async function POST(req: Request) {
  const stripe = getStripe();
  if (!stripe) return NextResponse.json({ error: "Le paiement n'est pas encore configuré." }, { status: 503 });
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "connexion" }, { status: 401 });

  const { plan, cycle } = (await req.json().catch(() => ({}))) as { plan?: string; cycle?: string };
  if (plan !== "premium" && plan !== "pro") return NextResponse.json({ error: "Formule inconnue" }, { status: 400 });
  // Pro : mensuel seulement. Les offres de saison ne concernent que Premium.
  const c: Cycle = cycle === "annuel" && plan === "premium" ? "annuel" : "mensuel";
  const origin = new URL(req.url).origin;

  try {
    const [price, customer, coupon] = await Promise.all([priceFor(plan, c), customerFor(user.id, user.email), plan === "premium" ? couponFor(activePromo(), c) : null]);
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer,
      line_items: [{ price, quantity: 1 }],
      locale: "fr",
      // Une offre en cours s'applique toute seule ; sinon, case « code promo » (Stripe refuse les deux à la fois).
      ...(coupon ? { discounts: [{ coupon }] } : { allow_promotion_codes: true }),
      billing_address_collection: "auto",
      success_url: `${origin}/compte?paiement=ok`,
      cancel_url: `${origin}/abonnement?plan=${plan}&cycle=${c}`,
      subscription_data: { metadata: { user_id: user.id, plan, cycle: c } },
      metadata: { user_id: user.id },
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("checkout", e);
    return NextResponse.json({ error: "Impossible d'ouvrir le paiement pour le moment." }, { status: 500 });
  }
}
