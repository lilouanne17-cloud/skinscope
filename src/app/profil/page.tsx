"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/components/ProfileProvider";
import { Baby, Flower2 } from "lucide-react";
import { ChoiceCard, ConcernPicker, SkinPicker } from "@/components/choices";
import type { Concern, Profile } from "@/lib/types";

export default function ProfilPage() {
  const { profile, setProfile } = useProfile();
  const [draft, setDraft] = useState<Profile>(profile);
  const router = useRouter();
  useEffect(() => setDraft(profile), [profile]);

  const toggleConcern = (c: Concern) =>
    setDraft((d) => ({ ...d, concerns: d.concerns.includes(c) ? d.concerns.filter((x) => x !== c) : [...d.concerns, c] }));

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="font-serif text-4xl">Mon profil peau</h1>
        <p className="mt-1 text-stone-600">Utilisé pour personnaliser les scores, les filtres et les routines. Stocké uniquement dans votre navigateur.</p>
      </div>

      <section>
        <h2 className="mb-3 font-serif text-2xl">Votre type de peau</h2>
        <SkinPicker value={draft.skinType} onChange={(t) => t && setDraft({ ...draft, skinType: t })} cols="sm:grid-cols-2" />
      </section>

      <section>
        <h2 className="font-serif text-2xl">Ce que vous voulez améliorer</h2>
        <p className="mb-3 mt-1 text-sm text-stone-600">Plusieurs choix possibles.</p>
        <ConcernPicker value={draft.concerns} onToggle={toggleConcern} cols="sm:grid-cols-2" />
      </section>

      <section>
        <h2 className="mb-3 font-serif text-2xl">Précautions</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          <ChoiceCard compact icon={Baby} selected={draft.pregnant} onClick={() => setDraft({ ...draft, pregnant: !draft.pregnant })} title="Enceinte ou allaitante" hint="On écarte les actifs déconseillés" />
          <ChoiceCard compact icon={Flower2} selected={!!draft.noFragrance} onClick={() => setDraft({ ...draft, noFragrance: !draft.noFragrance })} title="Je réagis au parfum" hint="On écarte les produits parfumés" />
        </div>
        <div className="card mt-3 flex items-center justify-between gap-4 p-4">
          <label htmlFor="max-prix" className="text-sm font-medium">Budget maximum par produit</label>
          <div className="relative w-32">
            <input
              id="max-prix" type="number" min={0} className="input pr-8 text-right" placeholder="Aucun"
              value={draft.maxPrice ?? ""}
              onChange={(e) => setDraft({ ...draft, maxPrice: e.target.value === "" ? null : Number(e.target.value) })}
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-stone-500">€</span>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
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
