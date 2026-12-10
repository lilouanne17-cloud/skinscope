"use client";

import { AlertTriangle, ArrowLeft, ArrowRight, Check, Info, Pencil } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAccount } from "@/components/AccountProvider";
import { ChoiceCard, DarkChoices } from "@/components/choices";
import { LockedPick } from "@/components/Locked";
import { RoutineTabs } from "@/components/RoutineTabs";
import { DarkBand } from "@/components/DarkBand";
import { scoreColor } from "@/components/ui";
import {
  buildHairRoutine,
  defaultHairSteps,
  EMPTY_HAIR,
  HAIR_CATEGORY,
  HAIR_CONCERNS,
  HAIR_STEPS,
  hairTips,
  SCALP,
  TEXTURE,
  THICKNESS,
  type HairCategory,
  type HairConcern,
  type HairProfile,
  type HairTexture,
  type HairThickness,
  type Scalp,
} from "@/lib/hair";
import { PLAN_BY_ID } from "@/lib/plans";
import { eur } from "@/lib/pricing";
import { activePromo, promoPrice } from "@/lib/promo";

const KEY = "skinscope-cheveux";
const WIZARD = ["Votre cuir chevelu", "Vos cheveux", "Vos besoins", "Votre budget"] as const;
const INTRO = [
  "Il décide du shampooing. Pensez à son état deux jours après un lavage.",
  "Leur forme et leur épaisseur décident des soins : ce qui nourrit des boucles alourdit des cheveux fins.",
  "Plusieurs choix possibles, ou aucun.",
  "On ne dépassera jamais ce montant.",
];

interface Saved {
  profile: HairProfile;
  steps: HairCategory[] | null;
  budget: number;
}

const ready = (p: HairProfile) => Boolean(p.scalp && p.texture && p.thickness);

export default function HairRoutinePage() {
  const [prof, setProf] = useState<HairProfile>(EMPTY_HAIR);
  const [steps, setSteps] = useState<HairCategory[] | null>(null);
  const [budget, setBudget] = useState(40);
  const [view, setView] = useState<number | "resultat" | null>(null);
  const premium = useAccount().plan !== "gratuit";

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) ?? "null") as Saved | null;
      if (s?.profile) {
        setProf({ ...EMPTY_HAIR, ...s.profile });
        setSteps(s.steps ?? null);
        setBudget(s.budget ?? 40);
        setView(ready(s.profile) ? "resultat" : 0);
        return;
      }
    } catch {}
    setView(0);
  }, []);

  useEffect(() => {
    if (view === null) return;
    localStorage.setItem(KEY, JSON.stringify({ profile: prof, steps, budget } satisfies Saved));
  }, [prof, steps, budget, view]);

  const effSteps = steps ?? defaultHairSteps(prof);
  const result = useMemo(() => buildHairRoutine(prof, effSteps, budget), [JSON.stringify(prof), effSteps.join(), budget]); // eslint-disable-line react-hooks/exhaustive-deps
  const set = <K extends keyof HairProfile>(k: K, v: HairProfile[K]) => setProf((p) => ({ ...p, [k]: v }));
  const toggleConcern = (c: HairConcern) => set("concerns", prof.concerns.includes(c) ? prof.concerns.filter((x) => x !== c) : [...prof.concerns, c]);
  const toggleStep = (id: HairCategory) => {
    const cur = effSteps;
    setSteps(cur.includes(id) ? cur.filter((x) => x !== id) : HAIR_STEPS.map((s) => s.id).filter((x) => x === id || cur.includes(x)));
  };
  const go = (v: number | "resultat") => {
    setView(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const canNext = view === 0 ? !!prof.scalp : view === 1 ? !!(prof.texture && prof.thickness) : true;

  if (view === null) return null;
  const promoMonthly = promoPrice(activePromo(), "mensuel");

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <DarkBand full={typeof view === "number"}>
        <RoutineTabs dark />
        <h1 className="mt-6 font-serif text-[2.4rem] leading-[1.05] tracking-tight sm:text-6xl">Ma routine cheveux</h1>
        <p className="mt-3 max-w-xl text-white/60">Shampooing, après-shampooing et soins choisis pour votre cuir chevelu et vos longueurs, sans produits qui se contredisent.</p>
      
        {typeof view === "number" && (
          <DarkChoices>
          <div key={view} className="fade-up mt-10">
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium uppercase tracking-[0.16em] text-blush-200">Étape {view + 1} sur {WIZARD.length}</span>
              {ready(prof) && <button onClick={() => go("resultat")} className="text-white/60 underline-offset-2 hover:text-white hover:underline">Voir ma routine</button>}
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {WIZARD.map((w, i) => (
                <button key={w} onClick={() => go(i)} aria-label={w} className={`h-[3px] rounded-full transition ${i <= view ? "bg-blush-200" : "bg-white/15"}`} />
              ))}
            </div>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl">{WIZARD[view]}</h2>
          <p className="mb-5 mt-1 text-white/60">{INTRO[view]}</p>

          {view === 0 && (
            <div className="grid gap-2 sm:grid-cols-2">
              {(Object.keys(SCALP) as Scalp[]).map((k) => (
                <ChoiceCard key={k} selected={prof.scalp === k} onClick={() => set("scalp", k)} title={SCALP[k].label} hint={SCALP[k].hint} />
              ))}
            </div>
          )}
          {view === 1 && (
            <div className="space-y-6">
              <div>
                <div className="label text-white/50!">Leur forme</div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {(Object.keys(TEXTURE) as HairTexture[]).map((k) => (
                    <ChoiceCard key={k} selected={prof.texture === k} onClick={() => set("texture", k)} title={TEXTURE[k].label} hint={TEXTURE[k].hint} />
                  ))}
                </div>
              </div>
              <div>
                <div className="label text-white/50!">Leur épaisseur</div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {(Object.keys(THICKNESS) as HairThickness[]).map((k) => (
                    <ChoiceCard key={k} compact selected={prof.thickness === k} onClick={() => set("thickness", k)} title={THICKNESS[k].label} hint={THICKNESS[k].hint} />
                  ))}
                </div>
              </div>
            </div>
          )}
          {view === 2 && (
            <div className="space-y-4">
              <div className="grid gap-2 sm:grid-cols-2">
                {(Object.keys(HAIR_CONCERNS) as HairConcern[]).map((k) => (
                  <ChoiceCard key={k} compact selected={prof.concerns.includes(k)} onClick={() => toggleConcern(k)} title={HAIR_CONCERNS[k].label} hint={HAIR_CONCERNS[k].hint} />
                ))}
              </div>
              <ChoiceCard compact selected={prof.noFragrance} onClick={() => set("noFragrance", !prof.noFragrance)} title="Sans parfum" hint="Mon cuir chevelu réagit aux parfums" />
            </div>
          )}
          {view === 3 && (
            <div className="space-y-5 rounded-3xl bg-white/[0.045] p-5 ring-1 ring-white/10 sm:p-6">
              <div className="text-center">
                <div className="font-serif text-6xl tabular-nums">{eur(budget)}</div>
                <div className="mt-1 text-sm text-white/50">maximum pour acheter toute la routine</div>
              </div>
              <input type="range" min={10} max={120} step={5} value={budget} onChange={(e) => setBudget(Number(e.target.value))} aria-label="Budget" className="w-full accent-blush-200" />
              <div className="flex flex-wrap justify-center gap-2">
                {[15, 25, 40, 60].map((v) => (
                  <button key={v} onClick={() => setBudget(v)} className={`chip ${budget === v ? "border-white bg-white text-noir" : "border-white/20 text-white/80 hover:border-white/50"}`}>{eur(v)}</button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-3">
            {view > 0 ? <button onClick={() => go(view - 1)} className="btn text-white ring-1 ring-white/25 hover:bg-white/10"><ArrowLeft className="h-4 w-4" /> Retour</button> : <span />}
            {view < WIZARD.length - 1 ? (
              <button onClick={() => go(view + 1)} disabled={!canNext} className="btn bg-white text-noir hover:bg-blush-100 disabled:opacity-40">Continuer <ArrowRight className="h-4 w-4" /></button>
            ) : (
              <button onClick={() => go("resultat")} disabled={!ready(prof)} className="btn bg-white text-noir hover:bg-blush-100 disabled:opacity-40">Voir ma routine <ArrowRight className="h-4 w-4" /></button>
            )}
          </div>
        </div>
          </DarkChoices>
        )}
      </DarkBand>

      {typeof view !== "number" && (
        <div className="fade-up space-y-6">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: "Cuir chevelu", value: prof.scalp ? SCALP[prof.scalp].label : "", step: 0 },
              { label: "Cheveux", value: `${prof.texture ? TEXTURE[prof.texture].label : ""}, ${prof.thickness ? THICKNESS[prof.thickness].label.toLowerCase() : ""}`, step: 1 },
              { label: "Besoins", value: prof.concerns.length ? prof.concerns.map((c) => HAIR_CONCERNS[c].label).join(", ") : "Aucun en particulier", step: 2 },
              { label: "Budget", value: `${eur(budget)} au total`, step: 3 },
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

          <div>
            <div className="label">Vos gestes</div>
            <div className="flex flex-wrap gap-2">
              {HAIR_STEPS.map((s) => {
                const on = effSteps.includes(s.id);
                return (
                  <button key={s.id} onClick={() => !s.essential && toggleStep(s.id)} aria-pressed={on} disabled={s.essential} className={`${on ? "chip-on" : "chip-off"} disabled:cursor-default`}>
                    {on && <Check className="h-3.5 w-3.5" />} {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          {!result.ok ? (
            <div className="card p-8 text-center">
              <p className="text-lg">Budget un peu juste pour ces gestes.</p>
              {result.minBudget > 0 && (
                <>
                  <p className="mt-1 text-stone-600">Il faut au minimum <strong>{eur(result.minBudget)}</strong>.</p>
                  <button onClick={() => setBudget(Math.ceil(result.minBudget / 5) * 5)} className="btn-primary mt-4">Passer à {eur(Math.ceil(result.minBudget / 5) * 5)}</button>
                </>
              )}
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-serif text-3xl">Votre routine</h2>
                  <p className="mt-1 text-sm text-stone-600">{result.picks.length} produits qui vont bien ensemble, dans votre budget.</p>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-semibold ${scoreColor(result.avgScore).text}`}>{result.avgScore}%</div>
                  <div className="text-xs text-stone-500">adaptée à vos cheveux</div>
                </div>
              </div>

              {result.dropped.length > 0 && (
                <p className="flex gap-2 rounded-2xl bg-amber-50 p-3 text-sm text-amber-900">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  Avec ce budget, on garde l&apos;essentiel. Pour ajouter {result.dropped.map((d) => HAIR_CATEGORY[d].toLowerCase()).join(" et ")}, augmentez un peu le budget.
                </p>
              )}

              {premium && (
                <div className="card p-4">
                  <div className="label">Total à l&apos;achat</div>
                  <div className="text-2xl font-semibold">{eur(result.total)}</div>
                </div>
              )}

              <ol className="space-y-3">
                {result.picks.map((pick, i) =>
                  premium || i === 0 ? (
                    <li key={pick.step.id} className="card p-4">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm text-white">{i + 1}</span>
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-stone-200">
                          <Image src={pick.product.image} alt="" fill sizes="64px" className="object-contain p-1" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs text-stone-500">{pick.step.label} · {pick.step.when}</div>
                          <div className="font-medium leading-snug">{pick.product.name}</div>
                          <div className="text-xs uppercase text-stone-500">{pick.product.brand}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold">{eur(pick.product.price)}</div>
                          <div className="text-xs text-stone-500">{pick.product.volume} ml</div>
                        </div>
                      </div>
                      {(pick.reasons.length > 0 || pick.warnings.length > 0) && (
                        <ul className="mt-3 space-y-1 border-t border-stone-100 pt-3 text-sm">
                          {pick.reasons.slice(0, 3).map((r) => (
                            <li key={r} className="flex gap-2 text-stone-700"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{r}</li>
                          ))}
                          {pick.warnings.map((w) => (
                            <li key={w} className="flex gap-2 text-amber-800"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />{w}</li>
                          ))}
                        </ul>
                      )}
                      <details className="mt-2 text-sm">
                        <summary className="cursor-pointer py-1 text-stone-500 hover:text-ink">Voir la composition</summary>
                        <p className="mt-1 text-xs leading-relaxed text-stone-600">{pick.product.inci}</p>
                        <a href={pick.product.source} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs text-stone-500 underline">Source : Open Beauty Facts</a>
                      </details>
                    </li>
                  ) : (
                    <li key={pick.step.id}>
                      <LockedPick index={i + 1} step={pick.step.label} moment={pick.step.when} />
                    </li>
                  ),
                )}
              </ol>

              {premium && result.notes.length > 0 && (
                <div className="rounded-2xl bg-white p-4 ring-1 ring-stone-200">
                  <div className="label">Ce qu&apos;on a évité pour vous</div>
                  <ul className="space-y-1 text-sm text-stone-700">{result.notes.map((n) => <li key={n}>{n}</li>)}</ul>
                </div>
              )}

              {premium ? (
                <div className="rounded-2xl bg-blush-100/70 p-5">
                  <div className="label">Les bons gestes</div>
                  <ul className="space-y-2 text-sm text-stone-700">
                    {hairTips(prof).map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-blush-700" />{t}</li>)}
                  </ul>
                </div>
              ) : (
                <div className="overflow-hidden rounded-3xl bg-noir p-6 text-white sm:p-8">
                  <h3 className="font-serif text-3xl leading-tight">Débloquez votre routine cheveux</h3>
                  <ul className="mt-4 space-y-2 text-sm text-stone-200">
                    {[`Les ${result.picks.length} produits choisis pour vous, avec leur prix`, "Pourquoi chaque produit vous convient", "Les bons gestes pour vos cheveux", "Votre routine peau en plus, dans le même abonnement"].map((t) => (
                      <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-blush-200" />{t}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link href="/abonnement?plan=premium&cycle=mensuel" className="btn bg-white text-ink hover:bg-blush-50">
                      Passer à Premium <span className="whitespace-nowrap">{promoMonthly != null && <s className="mr-1 opacity-60">{eur(PLAN_BY_ID.premium.monthly)}</s>}{eur(promoMonthly ?? PLAN_BY_ID.premium.monthly)}/mois</span>
                    </Link>
                    <Link href="/tarifs" className="text-sm text-stone-300 underline-offset-2 hover:text-white hover:underline">Voir les formules</Link>
                  </div>
                </div>
              )}
            </>
          )}
          <p className="text-xs text-stone-500">Photos et listes d&apos;ingrédients : Open Beauty Facts (CC BY-SA). Prix publics indicatifs. Peaussibility n&apos;est lié à aucune des marques citées.</p>
        </div>
      )}
    </div>
  );
}
