import { NextResponse } from "next/server";
import { paymentsEnabled, syncPlan } from "@/lib/billing/stripe";
import { currentUser } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/** Détail de l'abonnement, relu chez Stripe à chaque fois (page Mon compte). */
export async function GET() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "connexion" }, { status: 401 });
  if (!paymentsEnabled()) return NextResponse.json({ plan: "gratuit", status: null, cycle: null, periodEnd: null, cancelAtPeriodEnd: false });
  try {
    return NextResponse.json(await syncPlan(user.id));
  } catch (e) {
    console.error("abonnement", e);
    return NextResponse.json({ error: "Stripe indisponible" }, { status: 502 });
  }
}
