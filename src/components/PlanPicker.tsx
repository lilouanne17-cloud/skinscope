"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PLANS, type PlanId } from "@/lib/plans";
import { eur } from "@/lib/pricing";
import { activePromo, promoEnd, promoKeep, promoPrice } from "@/lib/promo";

export type Cycle = "mensuel" | "annuel";

/** Grille des formules avec bascule mensuel / annuel. */
export function PlanPicker({
  recommended,
  onChoose,
  title = "Choisissez votre formule",
  freeLabel = "Continuer gratuitement",
}: {
  recommended: PlanId;
  onChoose: (plan: PlanId, cycle: Cycle) => void;
  title?: string;
  freeLabel?: string;
}) {
  const promo = activePromo();
  const [cycle, setCycle] = useState<Cycle>(promo?.monthly ? "mensuel" : "annuel");
  return (
    <div>
      <div className="mb-4 flex flex-col items-center gap-3">
        {title && <h2 className="text-center font-serif text-3xl">{title}</h2>}
        <div className="flex rounded-full bg-white p-1 text-sm ring-1 ring-stone-200">
          {(["mensuel", "annuel"] as const).map((c) => (
            <button key={c} onClick={() => setCycle(c)} className={`rounded-full px-4 py-1.5 ${cycle === c ? "bg-ink text-white" : "text-stone-600"}`}>
              {c === "mensuel" ? "Mensuel" : "Annuel · 2 mois offerts"}
            </button>
          ))}
        </div>
      </div>
      {promo && (
        <p className="mx-auto mb-3 w-fit rounded-full bg-blush-50 px-4 py-1.5 text-center text-sm text-blush-800 ring-1 ring-blush-200">
          {promo.name} jusqu&apos;au {promoEnd(promo)}
        </p>
      )}
      <div className="mx-auto grid max-w-5xl gap-4 pt-2 md:grid-cols-3">
        {PLANS.map((p) => {
          const isRec = p.id === recommended;
          const reduced = p.id === "premium" ? promoPrice(promo, cycle) : null;
          const normal = p.monthly === 0 ? 0 : cycle === "annuel" && p.yearly ? p.yearly : p.monthly;
          const shown = reduced ?? normal;
          const price = cycle === "annuel" && p.yearly ? shown / 12 : shown;
          return (
            <div key={p.id} className={`card relative flex flex-col p-5 ${isRec ? "order-first ring-2 ring-blush-600 md:order-none md:-translate-y-2" : ""}`}>
              {isRec && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blush-600 px-3 py-1 text-xs font-medium text-white">
                  Recommandé pour vous
                </span>
              )}
              <div className="font-serif text-2xl">{p.name}</div>
              <p className="text-sm text-stone-500">{p.tagline}</p>
              <div className="mt-3">
                {reduced != null && <span className="mr-2 text-lg text-stone-400 line-through">{eur(cycle === "annuel" ? normal / 12 : normal)}</span>}
                <span className="text-3xl font-semibold">{price ? eur(price) : "0 €"}</span>
                <span className="text-stone-500"> {price ? "/ mois" : ""}</span>
              </div>
              {price > 0 && cycle === "annuel" && p.yearly && <p className="text-xs text-stone-500">soit {eur(shown)} facturés par an</p>}
              {price > 0 && cycle === "annuel" && !p.yearly && <p className="text-xs text-stone-500">Facturé au mois uniquement</p>}
              {reduced != null && promo && <p className="text-xs text-blush-700">Prix réduit {promoKeep(promo)}</p>}
              <ul className="mt-4 flex-1 space-y-1.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                    {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => onChoose(p.id, p.yearly ? cycle : "mensuel")} className={`${isRec ? "btn-primary" : "btn-ghost"} mt-5 w-full`}>
                {p.monthly ? `Choisir ${p.name}` : freeLabel}
              </button>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-center text-xs text-stone-500">Sans engagement · résiliable à tout moment</p>
    </div>
  );
}
