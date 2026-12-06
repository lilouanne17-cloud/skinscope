import { NextResponse } from "next/server";
import { customerFor, getStripe } from "@/lib/billing/stripe";
import { currentUser } from "@/lib/supabase/server";

/** Ouvre l'espace Stripe où l'on change de carte, télécharge ses factures ou résilie. */
export async function POST(req: Request) {
  const stripe = getStripe();
  const user = await currentUser();
  if (!stripe || !user) return NextResponse.json({ error: "Indisponible" }, { status: 400 });
  const origin = new URL(req.url).origin;
  try {
    const customer = await customerFor(user.id, user.email);
    // Réglages de l'espace client créés automatiquement s'ils n'existent pas encore.
    const configs = await stripe.billingPortal.configurations.list({ is_default: true, limit: 1 });
    const configuration =
      configs.data[0]?.id ??
      (
        await stripe.billingPortal.configurations.create({
          business_profile: { headline: "Peaussibility : gérer mon abonnement" },
          features: {
            invoice_history: { enabled: true },
            payment_method_update: { enabled: true },
            customer_update: { enabled: true, allowed_updates: ["email", "address"] },
            subscription_cancel: { enabled: true, mode: "at_period_end" },
          },
        })
      ).id;
    const session = await stripe.billingPortal.sessions.create({ customer, configuration, return_url: `${origin}/compte`, locale: "fr" });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("portail", e);
    return NextResponse.json({ error: "Impossible d'ouvrir l'espace de gestion." }, { status: 500 });
  }
}
