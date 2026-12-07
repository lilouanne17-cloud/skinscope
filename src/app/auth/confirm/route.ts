import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

/** Variante des liens par mail qui marche dans n'importe quel navigateur (modèle d'e-mail avec token_hash). */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  const next = url.searchParams.get("suite") ?? (type === "recovery" ? "/mot-de-passe" : "/compte");
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/compte";
  if (tokenHash && type) {
    const sb = await supabaseServer();
    const { error } = (await sb?.auth.verifyOtp({ type, token_hash: tokenHash })) ?? { error: true };
    if (!error) return NextResponse.redirect(new URL(safeNext, url.origin));
  }
  return NextResponse.redirect(new URL(`/connexion?erreur=${type === "recovery" ? "reset" : "lien"}`, url.origin));
}
