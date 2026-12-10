"use client";

import { ArrowLeft, ArrowRight, Check, Moon, Pencil, Sun, SunMoon } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { loadTracking, saveTracking, today } from "@/lib/tracking";
import { useProfile } from "@/components/ProfileProvider";
import { ChoiceCard, ConcernPicker, DarkChoices, SkinPicker } from "@/components/choices";
import { LockedPick } from "@/components/Locked";
import { RoutineTabs } from "@/components/RoutineTabs";
import { DarkBand } from "@/components/DarkBand";
import { ProductThumb, scoreColor } from "@/components/ui";
import { CONCERNS, SKIN_TYPES } from "@/lib/labels";
import { PLAN_BY_ID } from "@/lib/plans";
import { activePromo, promoPrice } from "@/lib/promo";
import { eur, monthlyCost } from "@/lib/pricing";
import { useAccount } from "@/components/AccountProvider";
import { buildRoutine, ESSENTIAL_STEPS, STEPS, type BudgetMode, type StepId } from "@/lib/routine";
import type { Concern, SkinType } from "@/lib/types";

const WIZARD = ["Votre peau", "Vos priorités", "Vos gestes", "Votre budget"] as const;
const STEP_INTRO = [
  "On adapte chaque produit à la façon dont votre peau se comporte.",
  "Choisissez ce que vous voulez améliorer. Plusieurs choix possibles, ou aucun.",
  "Les étapes de votre routine. Les essentielles sont déjà cochées.",
  "On ne dépassera jamais ce montant.",
];
const momentIcon = (m: string) => (m.startsWith("Matin &") ? SunMoon : m.startsWith("Matin") ? Sun : Moon);

export default function RoutinePage() {
  const { profile, isSet, ready } = useProfile();
  const router = useRouter();
  const [skin, setSkin] = useState<SkinType | null>(null);
  const [concerns, setConcerns] = useState<Concern[] | null>(null);
  const [steps, setSteps] = useState<StepId[]>(ESSENTIAL_STEPS);
  const [mode, setMode] = useState<BudgetMode>("achat");
  const [budget, setBudget] = useState(60);
  // null = assistant pas encore commencé ; un nombre = étape de l'assistant ; "resultat" = routine affichée
  const [view, setView] = useState<number | "resultat" | null>(null);
  const premium = useAccount().plan !== "gratuit";
  useEffect(() => {
    if (ready && view === null) setView(isSet ? "resultat" : 0);
  }, [ready, isSet, view]);

  const effSkin = skin ?? profile.skinType ?? "normale";
  const effConcerns = concerns ?? profile.concerns;
  const eff = { ...profile, skinType: effSkin, concerns: effConcerns };

  const result = useMemo(() => buildRoutine(eff, steps, budget, mode), [JSON.stringify(eff), steps, budget, mode]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggleStep = (id: StepId) => setSteps((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const toggleConcern = (c: Concern) => setConcerns(effConcerns.includes(c) ? effConcerns.filter((x) => x !== c) : [...effConcerns, c]);
  const go = (v: number | "resultat") => {
    setView(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (view === null) return null;

  const premiumPlan = PLAN_BY_ID.premium;
  const promoMonthly = promoPrice(activePromo(), "mensuel");

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <DarkBand full={typeof view === "number"}>
        <RoutineTabs dark />
        <h1 className="mt-6 font-serif text-[2.4rem] leading-[1.05] tracking-tight sm:text-6xl">Ma routine peau</h1>
        <p className="mt-3 max-w-xl text-white/60">
          Pour chaque étape, on choisit le produit le plus adapté à votre peau, sans dépasser votre budget.
        </p>
      
        {typeof view === "number" && (
          <DarkChoices>
          <div key={view} className="fade-up mt-10">
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium uppercase tracking-[0.16em] text-blush-200">Étape {view + 1} sur {WIZARD.length}</span>
              {isSet && (
                <button onClick={() => go("resultat")} className="text-white/60 underline-offset-2 hover:text-white hover:underline">Voir ma routine</button>
              )}
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {WIZARD.map((w, i) => (
                <button key={w} onClick={() => go(i)} aria-label={w} className={`h-[3px] rounded-full transition ${i <= view ? "bg-blush-200" : "bg-white/15"}`} />
              ))}
            </div>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl">{WIZARD[view]}</h2>
          <p className="mb-5 mt-1 text-white/60">{STEP_INTRO[view]}</p>

          {view === 0 && <SkinPicker value={effSkin} onChange={(v) => v && setSkin(v)} cols="sm:grid-cols-2" />}
          {view === 1 && <ConcernPicker value={effConcerns} onToggle={toggleConcern} cols="sm:grid-cols-2" />}
          {view === 2 && (
            <div className="grid gap-2 sm:grid-cols-2">
              {STEPS.map((s) => (
                <ChoiceCard
                  key={s.id}
                  compact
                  selected={steps.includes(s.id)}
                  onClick={() => toggleStep(s.id)}
                  icon={momentIcon(s.moment)}
                  title={
                    <>
                      {s.label}
                      {ESSENTIAL_STEPS.includes(s.id) && <span className="ml-2 rounded-full bg-blush-100 px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wide text-blush-700">Essentiel</span>}
                    </>
                  }
                  hint={s.moment}
                />
              ))}
            </div>
          )}
          {view === 3 && (
            <div className="space-y-5 rounded-3xl bg-white/[0.045] p-5 ring-1 ring-white/10 sm:p-6">
              <div className="flex rounded-full bg-white/10 p-1 text-sm">
                {(["achat", "mensuel"] as BudgetMode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => { setMode(m); setBudget(m === "achat" ? 60 : 15); }}
                    className={`flex-1 rounded-full px-2 py-2 ${mode === m ? "bg-white font-medium text-noir shadow-sm" : "text-white/65"}`}
                  >
                    {m === "achat" ? "Total à l'achat" : "Coût par mois"}
                  </button>
                ))}
              </div>
              <div className="text-center">
                <div className="font-serif text-6xl tabular-nums">{eur(budget)}</div>
                <div className="mt-1 text-sm text-white/50">{mode === "achat" ? "maximum pour acheter toute la routine" : "maximum par mois, une fois les produits entamés"}</div>
              </div>
              <input
                type="range"
                min={mode === "achat" ? 10 : 2}
                max={mode === "achat" ? 300 : 60}
                step={mode === "achat" ? 5 : 1}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                aria-label="Budget"
                className="w-full accent-blush-200"
              />
              <div className="flex flex-wrap justify-center gap-2">
                {(mode === "achat" ? [30, 60, 100, 150] : [5, 10, 20, 30]).map((v) => (
                  <button key={v} onClick={() => setBudget(v)} className={`chip ${budget === v ? "border-white bg-white text-noir" : "border-white/20 text-white/80 hover:border-white/50"}`}>{eur(v)}</button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-3">
            {view > 0 ? (
              <button onClick={() => go(view - 1)} className="btn text-white ring-1 ring-white/25 hover:bg-white/10"><ArrowLeft className="h-4 w-4" /> Retour</button>
            ) : <span />}
            {view < WIZARD.length - 1 ? (
              <button onClick={() => go(view + 1)} disabled={view === 2 && !steps.length} className="btn bg-white text-noir hover:bg-blush-100 disabled:opacity-40">
                Continuer <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button onClick={() => go("resultat")} className="btn bg-white text-noir hover:bg-blush-100">Voir ma routine <ArrowRight className="h-4 w-4" /></button>
            )}
          </div>
        </div>
          </DarkChoices>
        )}
      </DarkBand>

      {typeof view !== "number" && (
        <div className="fade-up space-y-6">
          {/* Récapitulatif modifiable */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: "Peau", value: SKIN_TYPES[effSkin], step: 0 },
              { label: "Priorités", value: effConcerns.length ? effConcerns.map((c) => CONCERNS[c]).join(", ") : "Aucune en particulier", step: 1 },
              { label: "Gestes", value: `${steps.length} étape${steps.length > 1 ? "s" : ""}`, step: 2 },
              { label: "Budget", value: `${eur(budget)} ${mode === "achat" ? "au total" : "/ mois"}`, step: 3 },
            ].map((r) => (
              <button key={r.label} onClick={() => go(r.step)} className="group rounded-2xl border border-stone-200 bg-white p-3 text-left transition hover:border-stone-400">
                <span className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {r.label}
                  <Pencil className="h-3.5 w-3.5 text-stone-400 group-hover:text-ink" />
                </span>
                <span className="mt-1 line-clamp-2 block text-sm font-medium">{r.value}</span>
              </button>
            ))}
          </div>

          {!steps.length ? (
            <div className="card p-10 text-center text-stone-600">Choisissez au moins une étape.</div>
          ) : !result.ok ? (
            <div className="card p-8 text-center">
              {result.missingSteps.length ? (
                <p>Aucun produit compatible pour : <strong>{result.missingSteps.join(", ")}</strong>.</p>
              ) : (
                <>
                  <p className="text-lg">Budget un peu juste pour ces {steps.length} étapes.</p>
                  <p className="mt-1 text-stone-600">Il faut au minimum <strong>{eur(result.minBudget)}</strong> {mode === "achat" ? "au total" : "par mois"}.</p>
                  <button onClick={() => setBudget(Math.ceil(result.minBudget))} className="btn-primary mt-4">Passer à {eur(Math.ceil(result.minBudget))}</button>
                </>
              )}
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-serif text-3xl">Votre routine</h2>
                  <p className="mt-1 text-sm text-stone-600">
                    {result.picks.length} produits sélectionnés parmi le catalogue, dans votre budget.
                  </p>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-semibold ${scoreColor(result.avgScore).text}`}>{result.avgScore}%</div>
                  <div className="text-xs text-stone-500">adaptée à votre peau</div>
                </div>
              </div>

              {premium && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="card p-4">
                    <div className="label">Total à l&apos;achat</div>
                    <div className="text-2xl font-semibold">{eur(result.totalPrice)}</div>
                  </div>
                  <div className="card p-4">
                    <div className="label">Coût par mois</div>
                    <div className="text-2xl font-semibold">{eur(result.totalMonthly)}</div>
                  </div>
                </div>
              )}

              <ol className="space-y-3">
                {result.picks.map((pick, i) =>
                  premium || i === 0 ? (
                    <li key={pick.step.id}>
                      <Link href={`/produits/${pick.product.slug}`} className="card flex items-center gap-3 p-4 hover:shadow-md sm:gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm text-white">{i + 1}</span>
                        <ProductThumb category={pick.product.category} brand={pick.product.brand} image={pick.product.image} className="h-14 w-14 shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs text-stone-500">{pick.step.label} · {pick.step.moment}</div>
                          <div className="font-medium leading-snug">{pick.product.name}</div>
                          <div className="text-xs uppercase text-stone-500">{pick.product.brand}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{eur(pick.product.price)}</div>
                          <div className="text-xs text-stone-500">{eur(monthlyCost(pick.product))}/mois</div>
                        </div>
                      </Link>
                    </li>
                  ) : (
                    <li key={pick.step.id}>
                      <LockedPick index={i + 1} step={pick.step.label} moment={pick.step.moment} />
                    </li>
                  ),
                )}
              </ol>

              {premium ? (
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
              ) : (
                <div className="overflow-hidden rounded-3xl bg-noir p-6 text-white sm:p-8">
                  <h3 className="font-serif text-3xl leading-tight">Débloquez votre routine complète</h3>
                  <ul className="mt-4 space-y-2 text-sm text-stone-200">
                    {[
                      `Les ${result.picks.length} produits choisis pour vous, avec leur prix`,
                      "Des alternatives moins chères pour chaque étape",
                      "Le suivi de votre peau et de votre budget",
                      "Votre routine cheveux en plus, dans le même abonnement",
                    ].map((t) => (
                      <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-blush-200" />{t}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link href="/abonnement?plan=premium&cycle=mensuel" className="btn bg-white text-ink hover:bg-blush-50">
                      Passer à Premium <span className="whitespace-nowrap">{promoMonthly != null && <s className="mr-1 opacity-60">{eur(premiumPlan.monthly)}</s>}{eur(promoMonthly ?? premiumPlan.monthly)}/mois</span>
                    </Link>
                    <Link href="/tarifs" className="text-sm text-stone-300 underline-offset-2 hover:text-white hover:underline">Voir les formules</Link>
                  </div>
                </div>
              )}
            </>
          )}
          <p className="text-xs text-stone-500">
            {profile.pregnant ? "Mode grossesse actif : les actifs déconseillés sont exclus." : <Link href="/profil" className="hover:underline">Enceinte ou allaitante ? Indiquez-le dans votre profil.</Link>}
          </p>
        </div>
      )}
    </div>
  );
}
