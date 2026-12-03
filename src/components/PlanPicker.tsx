"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PLANS, type PlanId } from "@/lib/plans";
import { eur } from "@/lib/pricing";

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
  const [cycle, setCycle] = useState<Cycle>("annuel");
  return (
    <div>
      <div className="mb-4 flex flex-col items-center gap-3">
        {title && <h2 className="text-center font-serif text-3xl">{title}</h2>}
        <div className="flex rounded-full bg-white p-1 text-sm ring-1 ring-stone-200">
          {(["mensuel", "annuel"] as const).map((c) => (
            <button key={c} onClick={() => setCycle(c)} className={`rounded-full px-4 py-1.5 ${cycle === c ? "bg-ink text-white" : "text-stone-600"}`}>
              {c === "mensuel" ? "Mensuel" : "Annuel · −33 %"}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 pt-2 md:grid-cols-3">
        {PLANS.map((p) => {
          const isRec = p.id === recommended;
          const price = p.monthly === 0 ? 0 : cycle === "annuel" && p.yearly ? p.yearly / 12 : p.monthly;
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
                <span className="text-3xl font-semibold">{price ? eur(price) : "0 €"}</span>
                <span className="text-stone-500"> {price ? "/ mois" : ""}</span>
              </div>
              {price > 0 && cycle === "annuel" && p.yearly && <p className="text-xs text-stone-500">soit {eur(p.yearly)} facturés par an</p>}
              <ul className="mt-4 flex-1 space-y-1.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                    {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => onChoose(p.id, cycle)} className={`${isRec ? "btn-primary" : "btn-ghost"} mt-5 w-full`}>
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
