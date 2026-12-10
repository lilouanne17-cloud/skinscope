"use client";

import { CircleCheck, CreditCard, LogOut, Sparkles, UserRound } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useAccount } from "@/components/AccountProvider";
import { useProfile } from "@/components/ProfileProvider";
import { CONCERNS, SKIN_TYPES } from "@/lib/labels";
import { PLAN_BY_ID, type PlanId } from "@/lib/plans";
import { PageHero } from "@/components/DarkBand";

interface Sub {
  plan: PlanId;
  status: string | null;
  cycle: "mensuel" | "annuel" | null;
  periodEnd: string | null;
  cancelAtPeriodEnd: boolean;
}

const date = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

function Compte() {
  const account = useAccount();
  const { profile, isSet } = useProfile();
  const router = useRouter();
  const params = useSearchParams();
  const [sub, setSub] = useState<Sub | null>(null);
  const [busy, setBusy] = useState<"" | "portail" | "supprimer">("");
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!account.loading && !account.user) router.replace("/connexion?suite=/compte");
  }, [account.loading, account.user, router]);

  useEffect(() => {
    if (!account.user) return;
    fetch("/api/compte/abonnement", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (!d.error) setSub(d);
        if (params.get("paiement") === "ok") account.refresh();
      })
      .catch(() => {});
  }, [account.user]); // eslint-disable-line react-hooks/exhaustive-deps

  if (account.loading || !account.user) return <div className="h-64" />;

  const plan = PLAN_BY_ID[sub?.plan ?? account.plan];
  const paid = plan.id !== "gratuit";

  const openPortal = async () => {
    setBusy("portail");
    setError("");
    const r = await fetch("/api/paiement/portail", { method: "POST" });
    const d = await r.json().catch(() => ({}));
    if (d.url) window.location.href = d.url;
    else {
      setError(d.error ?? "Impossible d'ouvrir l'espace de gestion.");
      setBusy("");
    }
  };

  const deleteAccount = async () => {
    setBusy("supprimer");
    const r = await fetch("/api/compte/supprimer", { method: "POST" });
    const d = await r.json().catch(() => ({}));
    if (d.ok) {
      await account.signOut();
      router.replace("/?compte=supprime");
    } else {
      setError(d.error ?? "Suppression impossible pour le moment.");
      setBusy("");
    }
  };

  return (
    <div className="space-y-6">
      {params.get("paiement") === "ok" && (
        <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 text-emerald-900">
          <CircleCheck className="h-5 w-5 shrink-0" />
          <p className="text-sm">Merci ! Votre abonnement est actif. Votre routine complète est débloquée.</p>
        </div>
      )}
      {params.get("motdepasse") === "ok" && (
        <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 text-emerald-900">
          <CircleCheck className="h-5 w-5 shrink-0" />
          <p className="text-sm">Votre nouveau mot de passe est enregistré.</p>
        </div>
      )}

      <section className="card p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="label">Votre formule</div>
            <div className="font-serif text-3xl">{plan.name}</div>
            {paid && sub?.periodEnd && (
              <p className="mt-1 text-sm text-stone-600">
                {sub.cancelAtPeriodEnd ? `Résiliée : accès jusqu'au ${date(sub.periodEnd)}` : `Prochain renouvellement le ${date(sub.periodEnd)}`}
                {sub.cycle && ` · paiement ${sub.cycle}`}
              </p>
            )}
            {paid && sub?.status === "past_due" && (
              <p className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">Le dernier paiement n&apos;est pas passé. Mettez à jour votre carte.</p>
            )}
          </div>
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${paid ? "bg-ink text-white" : "bg-blush-100 text-blush-700"}`}>
            <Sparkles className="h-5 w-5" strokeWidth={1.7} />
          </span>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          {paid ? (
            account.payments && (
              <button onClick={openPortal} disabled={!!busy} className="btn-ghost disabled:opacity-60">
                <CreditCard className="h-4 w-4" />
                {busy === "portail" ? "Ouverture…" : "Gérer mon abonnement"}
              </button>
            )
          ) : (
            <Link href="/abonnement?plan=premium&cycle=mensuel" className="btn-primary">Passer à Premium</Link>
          )}
          <Link href="/routine" className="btn-ghost">Ma routine</Link>
        </div>
        {paid && <p className="mt-3 text-xs text-stone-500">Carte bancaire, factures et résiliation se gèrent sur l&apos;espace sécurisé de Stripe.</p>}
      </section>

      <section className="card p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="label">Votre profil peau</div>
            {isSet ? (
              <>
                <div className="font-medium">Peau {SKIN_TYPES[profile.skinType!].toLowerCase()}</div>
                <p className="mt-0.5 text-sm text-stone-600">{profile.concerns.length ? profile.concerns.map((c) => CONCERNS[c]).join(", ") : "Pas de préoccupation particulière"}</p>
              </>
            ) : (
              <p className="text-sm text-stone-600">Pas encore rempli.</p>
            )}
          </div>
          <Link href="/profil" className="btn-ghost shrink-0 py-1.5!">{isSet ? "Modifier" : "Remplir"}</Link>
        </div>
      </section>

      <section className="card p-6">
        <div className="label">Connexion</div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-sm"><UserRound className="h-4 w-4 text-stone-500" />{account.user.email}</span>
          <button onClick={async () => { await account.signOut(); router.replace("/"); }} className="btn-ghost py-1.5!">
            <LogOut className="h-4 w-4" /> Se déconnecter
          </button>
        </div>
      </section>

      {error && <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800">{error}</p>}

      <div className="text-center">
        {confirmDelete ? (
          <div className="card mx-auto max-w-md space-y-3 p-5">
            <p className="text-sm">
              Supprimer définitivement votre compte ?{paid && " Votre abonnement sera arrêté immédiatement."} Cette action ne peut pas être annulée.
            </p>
            <div className="flex justify-center gap-3">
              <button onClick={() => setConfirmDelete(false)} className="btn-ghost py-1.5!">Annuler</button>
              <button onClick={deleteAccount} disabled={!!busy} className="btn bg-rose-700 py-1.5! text-white hover:bg-rose-800 disabled:opacity-60">
                {busy === "supprimer" ? "Suppression…" : "Supprimer"}
              </button>
            </div>
          </div>
        ) : (
          <button onClick={() => setConfirmDelete(true)} className="py-2 text-xs text-stone-500 hover:underline">Supprimer mon compte</button>
        )}
      </div>
    </div>
  );
}

export default function ComptePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHero width="max-w-2xl" title="Mon compte" />
      <Suspense>
        <Compte />
      </Suspense>
    </div>
  );
}
