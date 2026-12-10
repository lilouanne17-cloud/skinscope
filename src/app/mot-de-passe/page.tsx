"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { PageHero } from "@/components/DarkBand";

/** Choix d'un nouveau mot de passe, après le lien « mot de passe oublié ». */
export default function MotDePassePage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = (await supabaseBrowser()?.auth.updateUser({ password })) ?? { error: new Error("indisponible") };
    setBusy(false);
    if (error) setError("Impossible d'enregistrer ce mot de passe. Le lien a peut-être expiré : redemandez-en un.");
    else router.replace("/compte?motdepasse=ok");
  };

  return (
    <div className="mx-auto max-w-md space-y-6">
      <PageHero center width="max-w-md" title="Nouveau mot de passe" />
      <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8">
        <div>
          <label htmlFor="pw" className="label">Mot de passe</label>
          <input id="pw" type="password" required minLength={8} autoComplete="new-password" className="input py-3! text-base!" value={password} onChange={(e) => setPassword(e.target.value)} />
          <p className="mt-1 text-xs text-stone-500">8 caractères minimum.</p>
        </div>
        {error && <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800">{error}</p>}
        <button type="submit" disabled={busy} className="btn-primary w-full py-3.5! disabled:opacity-60">{busy ? "Un instant…" : "Enregistrer"}</button>
      </form>
    </div>
  );
}
