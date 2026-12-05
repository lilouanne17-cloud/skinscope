"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { loadTracking, saveTracking, today } from "@/lib/tracking";
import { useProfile } from "@/components/ProfileProvider";
import { ProductThumb, scoreColor } from "@/components/ui";
import { CONCERNS, SKIN_TYPES } from "@/lib/labels";
import { eur, monthlyCost } from "@/lib/pricing";
import { buildRoutine, ESSENTIAL_STEPS, STEPS, type BudgetMode, type StepId } from "@/lib/routine";
import type { Concern, SkinType } from "@/lib/types";

export default function RoutinePage() {
  const { profile } = useProfile();
  const router = useRouter();
  const [skin, setSkin] = useState<SkinType | null>(null);
  const [concerns, setConcerns] = useState<Concern[] | null>(null);
  const [steps, setSteps] = useState<StepId[]>(ESSENTIAL_STEPS);
  const [mode, setMode] = useState<BudgetMode>("achat");
  const [budget, setBudget] = useState(60);

  const effSkin = skin ?? profile.skinType ?? "normale";
  const effConcerns = concerns ?? profile.concerns;
  const eff = { ...profile, skinType: effSkin, concerns: effConcerns };

  const result = useMemo(() => buildRoutine(eff, steps, budget, mode), [JSON.stringify(eff), steps, budget, mode]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggleStep = (id: StepId) => setSteps((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const toggleConcern = (c: Concern) => setConcerns(effConcerns.includes(c) ? effConcerns.filter((x) => x !== c) : [...effConcerns, c]);
  const maxBudget = mode === "achat" ? 300 : 60;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-4xl">Créer ma routine</h1>
        <p className="mt-1 text-stone-600">
          Pour chaque étape, on choisit le produit le plus adapté à votre peau, sans dépasser votre budget.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="card space-y-5 p-5 lg:self-start">
          <div>
            <div className="label">Type de peau</div>
            <select className="input" aria-label="Type de peau" value={effSkin} onChange={(e) => setSkin(e.target.value as SkinType)}>
              {Object.entries(SKIN_TYPES).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
          <div>
            <div className="label">Préoccupations</div>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(CONCERNS) as Concern[]).map((c) => (
                <button key={c} onClick={() => toggleConcern(c)} className={effConcerns.includes(c) ? "chip-on text-xs!" : "chip-off text-xs!"}>{CONCERNS[c]}</button>
              ))}
            </div>
          </div>
          <div>
            <div className="label">Étapes</div>
            <div className="space-y-1.5">
              {STEPS.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={steps.includes(s.id)} onChange={() => toggleStep(s.id)} className="accent-blush-600" />
                  {s.label} <span className="text-xs text-stone-500">· {s.moment}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <div className="label">Budget</div>
            <div className="mb-3 flex rounded-full bg-stone-100 p-1 text-xs">
              {(["achat", "mensuel"] as BudgetMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => { setMode(m); setBudget(m === "achat" ? 60 : 15); }}
                  className={`flex-1 rounded-full px-2 py-1 ${mode === m ? "bg-white font-medium shadow-sm" : "text-stone-600"}`}
                >
                  {m === "achat" ? "Total à l'achat" : "Coût par mois"}
                </button>
              ))}
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-semibold">{eur(budget)}</span>
              <span className="text-xs text-stone-500">{mode === "achat" ? "au total" : "par mois"}</span>
            </div>
            <input type="range" min={mode === "achat" ? 10 : 2} max={maxBudget} step={mode === "achat" ? 5 : 1} value={budget} onChange={(e) => setBudget(Number(e.target.value))} aria-label="Budget" className="w-full accent-blush-600" />
          </div>
          <label className="flex items-center gap-2 text-xs text-stone-500">
            {profile.pregnant ? "Mode grossesse actif (depuis votre profil)" : <Link href="/profil" className="hover:underline">Enceinte ? Activez-le dans votre profil.</Link>}
          </label>
        </aside>

        <section>
          {!steps.length ? (
            <div className="card p-10 text-center text-stone-500">Sélectionnez au moins une étape.</div>
          ) : !result.ok ? (
            <div className="card p-8 text-center">
              {result.missingSteps.length ? (
                <p>Aucun produit compatible pour : <strong>{result.missingSteps.join(", ")}</strong>.</p>
              ) : (
                <>
                  <p className="text-lg">Budget insuffisant pour ces {steps.length} étapes.</p>
                  <p className="mt-1 text-stone-600">Il faut au minimum <strong>{eur(result.minBudget)}</strong> {mode === "achat" ? "au total" : "par mois"}.</p>
                  <button onClick={() => setBudget(Math.ceil(result.minBudget))} className="btn-primary mt-4">Ajuster à {eur(Math.ceil(result.minBudget))}</button>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="card p-4">
                  <div className="label">Total à l&apos;achat</div>
                  <div className="text-2xl font-semibold">{eur(result.totalPrice)}</div>
                </div>
                <div className="card p-4">
                  <div className="label">Coût mensuel estimé</div>
                  <div className="text-2xl font-semibold">{eur(result.totalMonthly)}</div>
                </div>
                <div className="card p-4">
                  <div className="label">Pertinence moyenne</div>
                  <div className={`text-2xl font-semibold ${scoreColor(result.avgScore).text}`}>{result.avgScore}%</div>
                </div>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-stone-100">
                <div className="h-2 bg-blush-500" style={{ width: `${Math.min(100, ((mode === "achat" ? result.totalPrice : result.totalMonthly) / budget) * 100)}%` }} />
              </div>
              <p className="text-xs text-stone-500">
                {Math.round(((mode === "achat" ? result.totalPrice : result.totalMonthly) / budget) * 100)} % du budget utilisé · routine la moins chère possible :{" "}
                {eur(result.cheapest)}
              </p>
              <ol className="space-y-3">
                {result.picks.map((pick, i) => (
                  <li key={pick.step.id}>
                    <Link href={`/produits/${pick.product.slug}`} className="card flex items-center gap-4 p-4 hover:shadow-md">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm text-white">{i + 1}</span>
                      <ProductThumb category={pick.product.category} brand={pick.product.brand} image={pick.product.image} className="h-14 w-14 shrink-0 text-2xl" />
                      <div className="flex-1">
                        <div className="text-xs text-stone-500">{pick.step.label} · {pick.step.moment}</div>
                        <div className="font-medium">{pick.product.name}</div>
                        <div className="text-xs uppercase text-stone-500">{pick.product.brand}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{eur(pick.product.price)}</div>
                        <div className="text-xs text-stone-500">{eur(monthlyCost(pick.product))}/mois</div>
                        <div className={`text-xs font-medium ${scoreColor(pick.score).text}`}>{pick.score}% adapté</div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-blush-100/70 p-4">
                <p className="text-sm text-stone-700">Cette routine vous plaît ? Adoptez-la pour suivre l&apos;évolution de votre peau.</p>
                <button
                  onClick={() => {
                    const t = loadTracking();
                    saveTracking({ ...t, routine: result.picks.map((p) => ({ slug: p.product.slug, step: p.step.label })), routineStart: today() });
                    router.push("/suivi");
                  }}
                  className="btn-primary"
                >
                  Adopter cette routine
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
