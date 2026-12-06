import { NextResponse } from "next/server";
import { currentUser, supabaseAdmin } from "@/lib/supabase/server";

/** Enregistre le profil de peau dans le compte. */
export async function POST(req: Request) {
  const user = await currentUser();
  const db = supabaseAdmin();
  if (!user || !db) return NextResponse.json({ ok: false }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ ok: false }, { status: 400 });
  const p = body as Record<string, unknown>;
  const profile = {
    skinType: typeof p.skinType === "string" ? p.skinType : null,
    concerns: Array.isArray(p.concerns) ? p.concerns.filter((c) => typeof c === "string").slice(0, 10) : [],
    pregnant: Boolean(p.pregnant),
    noFragrance: Boolean(p.noFragrance),
    maxPrice: typeof p.maxPrice === "number" ? p.maxPrice : null,
  };
  await db.from("accounts").upsert({ id: user.id, email: user.email, skin_profile: profile, updated_at: new Date().toISOString() });
  return NextResponse.json({ ok: true });
}
