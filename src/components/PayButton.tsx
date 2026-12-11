"use client";

import { Lock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useAccount } from "./AccountProvider";

/** Bouton « Payer » : demande d'abord de se connecter, puis ouvre la page de paiement sécurisée de Stripe. */
export function PayButton({ plan, cycle, label }: { plan: "premium" | "pro"; cycle: "mensuel" | "annuel"; label: string }) {
  const account = useAccount();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const here = `/abonnement?plan=${plan}&cycle=${cycle}`;

  if (account.loading) return <div className="h-[52px] animate-pulse rounded-full bg-stone-200" />;

  if (!account.enabled || !account.payments) {
    return (
      <div className="card space-y-1 p-5 text-center">
        <p className="font-medium">Le paiement en ligne ouvre très bientôt.</p>
        <p className="text-sm text-stone-600">Votre diagnostic est enregistré dans ce navigateur.</p>
      </div>
    );
  }

  if (!account.user) {
    return (
      <div className="space-y-3 text-center">
        <Link href={`/connexion?mode=inscription&suite=${encodeURIComponent(here)}`} className="btn-primary w-full py-3.5!">
          Créer mon compte pour continuer
        </Link>
        <p className="text-sm text-stone-600">
          Déjà un compte ? <Link href={`/connexion?suite=${encodeURIComponent(here)}`} className="font-medium underline underline-offset-2">Se connecter</Link>
        </p>
      </div>
    );
  }

  if (account.plan !== "gratuit") {
    return (
      <div className="card space-y-3 p-5 text-center">
        <p className="font-medium">Vous êtes déjà abonnée.</p>
        <Link href="/compte" className="btn-ghost">Gérer mon abonnement</Link>
      </div>
    );
  }

  const pay = async () => {
    setBusy(true);
    setError("");
    const r = await fetch("/api/paiement/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan, cycle }),
    });
    const d = await r.json().catch(() => ({}));
    if (d.url) window.location.href = d.url;
    else {
      setError(d.error ?? "Impossible d'ouvrir le paiement.");
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      <button onClick={pay} disabled={busy} className="btn-primary w-full py-3.5! disabled:opacity-60">
        <Lock className="h-4 w-4" /> {busy ? "Ouverture du paiement…" : label}
      </button>
      <p className="text-center text-xs text-stone-500">Paiement sécurisé par Stripe. Sans engagement, résiliable à tout moment depuis votre compte.</p>
      {error && <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800">{error}</p>}
    </div>
  );
}
