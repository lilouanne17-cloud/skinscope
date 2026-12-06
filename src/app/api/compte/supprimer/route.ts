import { NextResponse } from "next/server";
import { getStripe } from "@/lib/billing/stripe";
import { currentUser, supabaseAdmin } from "@/lib/supabase/server";

/** Suppression du compte (droit à l'effacement) : abonnement arrêté, données effacées. */
export async function POST() {
  const user = await currentUser();
  const db = supabaseAdmin();
  if (!user || !db) return NextResponse.json({ ok: false }, { status: 401 });
  const { data } = await db.from("accounts").select("stripe_customer_id").eq("id", user.id).maybeSingle();
  const stripe = getStripe();
  if (data?.stripe_customer_id && stripe) {
    try {
      const subs = await stripe.subscriptions.list({ customer: data.stripe_customer_id, status: "active", limit: 10 });
      for (const s of subs.data) await stripe.subscriptions.cancel(s.id);
    } catch (e) {
      console.error("suppression stripe", e);
      return NextResponse.json({ ok: false, error: "Impossible d'arrêter l'abonnement. Réessayez." }, { status: 502 });
    }
  }
  const { error } = await db.auth.admin.deleteUser(user.id);
  if (error) return NextResponse.json({ ok: false, error: "Suppression impossible pour le moment." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
