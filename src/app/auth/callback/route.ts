import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

/** Retour depuis un lien reçu par mail (confirmation d'inscription, nouveau mot de passe). */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("suite") ?? "/compte";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/compte";
  if (code) {
    const sb = await supabaseServer();
    const { error } = (await sb?.auth.exchangeCodeForSession(code)) ?? { error: true };
    if (!error) return NextResponse.redirect(new URL(safeNext, url.origin));
  }
  return NextResponse.redirect(new URL("/connexion?erreur=lien", url.origin));
}
