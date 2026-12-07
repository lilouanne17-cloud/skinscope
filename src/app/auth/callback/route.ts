import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";

/** Retour depuis un lien reçu par mail (confirmation d'inscription, nouveau mot de passe). */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("suite") ?? "/compte";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/compte";
  const reset = safeNext.startsWith("/mot-de-passe");
  if (code) {
    const sb = await supabaseServer();
    const { error } = (await sb?.auth.exchangeCodeForSession(code)) ?? { error: true };
    if (!error) return NextResponse.redirect(new URL(safeNext, url.origin));
    // Lien ouvert dans un autre navigateur que celui de l'inscription (ex. Mail → Safari) :
    // l'adresse est déjà confirmée par Supabase, il suffit de se connecter.
    if (!reset) return NextResponse.redirect(new URL("/connexion?confirme=1", url.origin));
  }
  return NextResponse.redirect(new URL(`/connexion?erreur=${reset ? "reset" : "lien"}`, url.origin));
}
