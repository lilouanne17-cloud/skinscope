"use client";

import { MailCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAccount } from "@/components/AccountProvider";
import { supabaseBrowser } from "@/lib/supabase/client";

type Mode = "connexion" | "inscription" | "oubli";

function frenchError(msg: string): string {
  const m = msg.toLowerCase();
  if (m.includes("invalid login")) return "E-mail ou mot de passe incorrect.";
  if (m.includes("already registered") || m.includes("already been registered")) return "Un compte existe déjà avec cet e-mail. Connectez-vous.";
  if (m.includes("not confirmed")) return "Confirmez d'abord votre adresse avec le lien reçu par e-mail.";
  if (m.includes("rate limit") || m.includes("too many")) return "Trop de tentatives. Réessayez dans quelques minutes.";
  if (m.includes("password")) return "Le mot de passe doit contenir au moins 8 caractères.";
  if (m.includes("email")) return "Cette adresse e-mail n'est pas valide.";
  return "Une erreur est survenue. Réessayez.";
}

function ConnexionForm() {
  const router = useRouter();
  const params = useSearchParams();
  const suite = params.get("suite");
  const next = suite && suite.startsWith("/") && !suite.startsWith("//") ? suite : "/compte";
  const account = useAccount();
  const [mode, setMode] = useState<Mode>(params.get("mode") === "inscription" ? "inscription" : "connexion");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const erreur = params.get("erreur");
  const [error, setError] = useState(
    erreur === "lien"
      ? "Ce lien a expiré ou a déjà servi. Connectez-vous, ou demandez un nouveau lien."
      : erreur === "reset"
        ? "Ce lien ne fonctionne pas ici. Redemandez-le, puis ouvrez-le dans le même navigateur que ce site."
        : "",
  );
  const confirmed = params.get("confirme") === "1";
  const [sent, setSent] = useState<null | "confirmation" | "oubli">(null);

  useEffect(() => {
    if (account.user) router.replace(next);
  }, [account.user, next, router]);

  if (!account.loading && !account.enabled) {
    return (
      <div className="card p-8 text-center">
        <p className="font-medium">Les comptes ouvrent très bientôt.</p>
        <p className="mt-1 text-sm text-stone-600">En attendant, toutes vos données restent dans ce navigateur.</p>
      </div>
    );
  }

  const callback = (to: string) => `${window.location.origin}/auth/callback?suite=${encodeURIComponent(to)}`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = supabaseBrowser();
    if (!sb) return;
    setBusy(true);
    setError("");
    try {
      if (mode === "connexion") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await account.refresh();
        router.replace(next);
      } else if (mode === "inscription") {
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: callback(next) } });
        if (error) throw error;
        if (data.session) {
          await account.refresh();
          router.replace(next);
        } else setSent("confirmation");
      } else {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: callback("/mot-de-passe") });
        if (error) throw error;
        setSent("oubli");
      }
    } catch (err) {
      setError(frenchError(err instanceof Error ? err.message : String(err)));
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <div className="card p-8 text-center">
        <MailCheck className="mx-auto h-10 w-10 text-blush-600" strokeWidth={1.5} />
        <h2 className="mt-3 font-serif text-2xl">Regardez vos e-mails</h2>
        <p className="mt-2 text-stone-600">
          {sent === "confirmation"
            ? <>Nous avons envoyé un lien à <strong>{email}</strong>. Cliquez dessus pour activer votre compte.</>
            : <>Si un compte existe pour <strong>{email}</strong>, vous allez recevoir un lien pour choisir un nouveau mot de passe.</>}
        </p>
        <p className="mt-3 text-xs text-stone-500">Pensez à regarder dans les courriers indésirables.</p>
      </div>
    );
  }

  return (
    <div className="card p-6 sm:p-8">
      {mode !== "oubli" && (
        <div className="mb-6 flex rounded-full bg-stone-100 p-1 text-sm">
          {(["connexion", "inscription"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => { setMode(m); setError(""); }}
              className={`flex-1 rounded-full px-3 py-2 ${mode === m ? "bg-white font-medium shadow-sm" : "text-stone-600"}`}
            >
              {m === "connexion" ? "J'ai un compte" : "Créer un compte"}
            </button>
          ))}
        </div>
      )}
      {mode === "oubli" && (
        <div className="mb-5">
          <h2 className="font-serif text-2xl">Mot de passe oublié</h2>
          <p className="mt-1 text-sm text-stone-600">Indiquez votre e-mail, on vous envoie un lien pour en choisir un nouveau.</p>
        </div>
      )}
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="email" className="label">E-mail</label>
          <input id="email" type="email" required autoComplete="email" className="input py-3! text-base!" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        {mode !== "oubli" && (
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="password" className="label">Mot de passe</label>
              {mode === "connexion" && (
                <button type="button" onClick={() => { setMode("oubli"); setError(""); }} className="text-xs text-stone-600 hover:underline">
                  Oublié ?
                </button>
              )}
            </div>
            <input
              id="password"
              type="password"
              required
              minLength={8}
              autoComplete={mode === "inscription" ? "new-password" : "current-password"}
              className="input py-3! text-base!"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {mode === "inscription" && <p className="mt-1 text-xs text-stone-500">8 caractères minimum.</p>}
          </div>
        )}
        {confirmed && !error && (
          <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-900">Votre adresse est confirmée. Connectez-vous pour continuer.</p>
        )}
        {error && <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800">{error}</p>}
        <button type="submit" disabled={busy} className="btn-primary w-full py-3.5! disabled:opacity-60">
          {busy ? "Un instant…" : mode === "connexion" ? "Se connecter" : mode === "inscription" ? "Créer mon compte" : "Recevoir le lien"}
        </button>
        {mode === "oubli" && (
          <button type="button" onClick={() => setMode("connexion")} className="w-full py-2 text-sm text-stone-600 hover:underline">Retour</button>
        )}
      </form>
      {mode === "inscription" && (
        <p className="mt-4 text-center text-xs leading-relaxed text-stone-500">
          En créant un compte, vous acceptez notre <Link href="/confidentialite" className="underline">politique de confidentialité</Link>.
        </p>
      )}
    </div>
  );
}

export default function ConnexionPage() {
  return (
    <div className="mx-auto max-w-md space-y-6">
      <div className="text-center">
        <h1 className="font-serif text-4xl">Mon compte</h1>
        <p className="mt-2 text-stone-600">Retrouvez votre profil et votre routine sur tous vos appareils.</p>
      </div>
      <Suspense>
        <ConnexionForm />
      </Suspense>
    </div>
  );
}
