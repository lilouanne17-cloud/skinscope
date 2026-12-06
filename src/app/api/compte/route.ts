import { NextResponse } from "next/server";
import { paymentsEnabled, planOf } from "@/lib/billing/stripe";
import { accountsEnabled } from "@/lib/supabase/env";
import { currentUser, supabaseAdmin } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/** Qui est connecté, et avec quelle formule. */
export async function GET() {
  const base = { enabled: accountsEnabled(), payments: paymentsEnabled() };
  const user = await currentUser();
  if (!user) return NextResponse.json({ ...base, user: null, plan: "gratuit", profile: null });
  const plan = await planOf(user.id);
  const { data } = (await supabaseAdmin()?.from("accounts").select("skin_profile").eq("id", user.id).maybeSingle()) ?? { data: null };
  return NextResponse.json({ ...base, user: { email: user.email }, plan, profile: data?.skin_profile ?? null });
}
