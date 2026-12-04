"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/components/ProfileProvider";
import { CONCERNS, SKIN_TYPES } from "@/lib/labels";
import type { Concern, Profile, SkinType } from "@/lib/types";

const SKIN_HINT: Record<SkinType, string> = {
  normale: "Ni tiraillements ni brillance marquée.",
  seche: "Tiraille, peut desquamer, manque de confort.",
  grasse: "Brille sur tout le visage, pores visibles.",
  mixte: "Zone T brillante, joues normales à sèches.",
  sensible: "Rougit, picote ou réagit facilement.",
};

export default function ProfilPage() {
  const { profile, setProfile } = useProfile();
  const [draft, setDraft] = useState<Profile>(profile);
  const router = useRouter();
  useEffect(() => setDraft(profile), [profile]);

  const toggleConcern = (c: Concern) =>
    setDraft((d) => ({ ...d, concerns: d.concerns.includes(c) ? d.concerns.filter((x) => x !== c) : [...d.concerns, c] }));

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-serif text-4xl">Mon profil peau</h1>
        <p className="mt-1 text-stone-600">Utilisé pour personnaliser les scores, les filtres et les routines. Stocké uniquement dans votre navigateur.</p>
      </div>

      <div className="card space-y-3 p-5">
        <div className="label">Type de peau</div>
        <div className="grid gap-2 sm:grid-cols-2">
          {(Object.keys(SKIN_TYPES) as SkinType[]).map((t) => (
            <button
              key={t}
              onClick={() => setDraft({ ...draft, skinType: t })}
              className={`rounded-xl border p-3 text-left transition ${draft.skinType === t ? "border-ink bg-ink text-white" : "border-stone-200 hover:border-stone-400"}`}
            >
              <div className="font-medium">{SKIN_TYPES[t]}</div>
              <div className={`text-xs ${draft.skinType === t ? "text-stone-300" : "text-stone-500"}`}>{SKIN_HINT[t]}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="card space-y-3 p-5">
        <div className="label">Préoccupations (plusieurs choix)</div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(CONCERNS) as Concern[]).map((c) => (
            <button key={c} onClick={() => toggleConcern(c)} className={draft.concerns.includes(c) ? "chip-on" : "chip-off"}>{CONCERNS[c]}</button>
          ))}
        </div>
      </div>

      <div className="card grid gap-4 p-5 sm:grid-cols-2">
        <div>
          <label className="label">Budget max par produit (€)</label>
          <input
            type="number" min={0} className="input" aria-label="Budget max par produit" placeholder="Aucun"
            value={draft.maxPrice ?? ""}
            onChange={(e) => setDraft({ ...draft, maxPrice: e.target.value === "" ? null : Number(e.target.value) })}
          />
        </div>
        <label className="flex items-center gap-2 self-end pb-2 text-sm">
          <input type="checkbox" checked={draft.pregnant} onChange={(e) => setDraft({ ...draft, pregnant: e.target.checked })} className="accent-blush-600" />
          Enceinte ou allaitante
        </label>
        <label className="flex items-center gap-2 text-sm sm:col-span-2">
          <input type="checkbox" checked={!!draft.noFragrance} onChange={(e) => setDraft({ ...draft, noFragrance: e.target.checked })} className="accent-blush-600" />
          Je réagis au parfum (exclure les produits parfumés)
        </label>
      </div>

      <div className="flex gap-3">
        <button
          disabled={!draft.skinType}
          onClick={() => { setProfile(draft); router.push("/produits?sort=pertinence"); }}
          className="btn-primary disabled:opacity-40"
        >
          Enregistrer et voir mes produits
        </button>
        <button onClick={() => { setProfile(draft); router.push("/routine"); }} disabled={!draft.skinType} className="btn-ghost disabled:opacity-40">
          Générer ma routine
        </button>
      </div>
    </div>
  );
}
