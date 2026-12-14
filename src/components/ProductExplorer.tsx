"use client";

import { Baby, Bubbles, Check, ChevronDown, Droplets, Euro, Eye, Pipette, ScanFace, ScanLine, Search, ShieldCheck, SoapDispenserDroplet, Sparkles, SprayCan, Sun, UserRound, X, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { PRODUCTS } from "@/data/products";
import { analyzeProduct, hasFlag, norm } from "@/lib/analyze";
import { CATEGORIES, CONCERNS, SKIN_TYPES } from "@/lib/labels";
import { matchScore } from "@/lib/match";
import { eur, monthlyCost, pricePer100ml } from "@/lib/pricing";
import type { Category, Concern, Flag, SkinType } from "@/lib/types";
import { ChoiceCard, ConcernPicker, SkinPicker } from "./choices";
import { ProductCard } from "./ProductCard";
import { useProfile } from "./ProfileProvider";
import { haptic } from "@/lib/haptic";

type Basis = "prix" | "100ml" | "mois";
type Sort = "pertinence" | "score" | "prix-asc" | "prix-desc" | "prix100" | "mois";
type Exclusion = Flag | "comedogene";

const EXCLUSIONS: { id: Exclusion; label: string }[] = [
  { id: "parfum", label: "Sans parfum" },
  { id: "allergene", label: "Sans allergène" },
  { id: "alcool-sec", label: "Sans alcool asséchant" },
  { id: "huile-essentielle", label: "Sans huile essentielle" },
  { id: "sulfate", label: "Sans sulfate" },
  { id: "paraben", label: "Sans paraben" },
  { id: "silicone", label: "Sans silicone" },
  { id: "filtre-controverse", label: "Sans filtre UV controversé" },
  { id: "comedogene", label: "Non comédogène" },
];

const BASIS_LABEL: Record<Basis, string> = { prix: "Prix du produit", "100ml": "Prix au 100 ml", mois: "Coût par mois" };
const CAT_ICON: Record<Category, LucideIcon> = {
  demaquillant: Droplets,
  nettoyant: Bubbles,
  tonique: SprayCan,
  exfoliant: Sparkles,
  serum: Pipette,
  "contour-yeux": Eye,
  hydratant: SoapDispenserDroplet,
  spf: Sun,
  masque: ScanFace,
};

const UNIT: Record<Basis, string> = { prix: "par produit", "100ml": "au 100 ml", mois: "par mois" };

/** Bornes et pas de la barre selon la base choisie (prix, prix au 100 ml, coût par mois). */
function rangeFor(basis: Basis) {
  const values = PRODUCTS.map((p) => costFor(basis, p));
  const step = basis === "mois" ? 0.5 : 1;
  const lo = Math.max(step, Math.floor(Math.min(...values)));
  const hi = Math.ceil(Math.max(...values) / step) * step;
  return { values, lo, hi, step };
}

/** Une seule barre : on fait glisser le budget maximum. */
function BudgetSlider({ basis, max, onChange }: { basis: Basis; max: string; onChange: (v: string) => void }) {
  const { values, lo, hi, step } = useMemo(() => rangeFor(basis), [basis]);
  // Échelle « racine carrée » : plus de précision sur les petits budgets, où se trouvent la plupart des produits.
  const toT = (v: number) => Math.sqrt(Math.max(0, (v - lo) / (hi - lo)));
  const fromT = (t: number) => Math.round((lo + (hi - lo) * t * t) / step) * step;
  const value = max === "" ? hi : Math.min(hi, Math.max(lo, Number(max)));
  const all = value >= hi;
  const kept = values.filter((v) => v <= value).length;

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span key={basis} className="fade-up text-3xl font-semibold tabular-nums">{all ? "Tous" : eur(value)}</span>
        <span className="text-xs text-stone-500">{all ? "les prix" : `max ${UNIT[basis]}`}</span>
      </div>
      <input
        type="range"
        min={0}
        max={1000}
        value={Math.round(toT(value) * 1000)}
        onChange={(e) => {
          const v = fromT(Number(e.target.value) / 1000);
          onChange(v >= hi ? "" : String(Math.max(lo, v)));
        }}
        aria-label={`Budget maximum ${UNIT[basis]}`}
        aria-valuetext={all ? "Tous les prix" : eur(value)}
        className="mt-4 h-8 w-full touch-none accent-ink"
      />
      <div className="flex justify-between text-xs text-stone-500">
        <span>{eur(lo)}</span>
        <span className="font-medium text-ink">{kept} dans ce budget</span>
        <span>{eur(hi)}</span>
      </div>
    </div>
  );
}

function costFor(basis: Basis, p: (typeof PRODUCTS)[number]) {
  return basis === "prix" ? p.price : basis === "100ml" ? pricePer100ml(p) : monthlyCost(p);
}

const CAT_TIPS: Record<Category, string[]> = {
  demaquillant: [
    "Une eau micellaire suffit pour un maquillage léger ; une huile ou un baume retire mieux le maquillage waterproof et la crème solaire.",
    "Si vous utilisez une huile, faites suivre d'un nettoyant doux : c'est le double nettoyage.",
    "Peau sensible : préférez une formule sans parfum et rincez si votre peau picote.",
  ],
  nettoyant: [
    "Un bon nettoyant laisse la peau confortable : si elle tiraille après le rinçage, il est trop décapant.",
    "Peau grasse ou à imperfections : un gel doux, éventuellement avec un peu d'acide salicylique.",
    "Peau sèche ou sensible : une crème ou un lait lavant, sans sulfates agressifs.",
  ],
  tonique: [
    "Une lotion n'est pas indispensable : elle sert surtout à apporter un actif (exfoliant doux, hydratant).",
    "Évitez les lotions très alcoolisées, qui assèchent la peau.",
    "Appliquez-la après le nettoyant, avant le sérum.",
  ],
  exfoliant: [
    "AHA (acide glycolique, lactique) pour l'éclat et le grain de peau ; BHA (acide salicylique) pour les pores et les imperfections.",
    "Commencez 2 fois par semaine, le soir, puis augmentez si votre peau le tolère.",
    "Les acides rendent la peau plus sensible au soleil : protection solaire obligatoire le lendemain.",
  ],
  serum: [
    "Le sérum est l'étape qui traite : choisissez-le selon votre préoccupation principale.",
    "Niacinamide pour les pores et les rougeurs, vitamine C le matin pour l'éclat, rétinoïdes le soir pour les rides.",
    "Introduisez un seul nouvel actif à la fois, pour savoir lequel convient à votre peau.",
  ],
  "contour-yeux": [
    "La peau du contour des yeux est fine : on applique une petite quantité en tapotant.",
    "Caféine pour les poches, actifs hydratants pour les ridules.",
    "Une bonne crème hydratante sans parfum peut aussi faire l'affaire.",
  ],
  hydratant: [
    "Toutes les peaux ont besoin d'hydratation, même les peaux grasses : choisissez alors une texture gel légère.",
    "Céramides et glycérine renforcent la barrière de la peau.",
    "Le matin, l'hydratant passe avant la protection solaire.",
  ],
  spf: [
    "SPF 30 minimum tous les jours, SPF 50 en été ou si vous utilisez des acides ou du rétinol.",
    "Il en faut une bonne quantité : environ deux longueurs de doigt pour le visage et le cou.",
    "Renouvelez l'application toutes les deux heures en extérieur.",
  ],
  masque: [
    "Un masque est un plus, pas une étape quotidienne : 1 à 2 fois par semaine.",
    "Argile pour les peaux grasses, masque hydratant pour les peaux sèches ou déshydratées.",
    "Ne laissez pas sécher complètement un masque à l'argile, il pourrait irriter.",
  ],
};

type Panel = "peau" | "besoin" | "budget" | "compo";
const SCORE_STEPS = [0, 50, 65, 80];

export function ProductExplorer({ initial }: { initial: Record<string, string | undefined> }) {
  const { profile, isSet } = useProfile();
  const [q, setQ] = useState(initial.q ?? "");
  const [cat, setCat] = useState<Category | "">((initial.cat as Category) ?? "");
  const [skin, setSkin] = useState<SkinType | "">((initial.peau as SkinType) ?? "");
  const [concern, setConcern] = useState<Concern | "">((initial.concern as Concern) ?? "");
  const [basis, setBasis] = useState<Basis>((initial.basis as Basis) ?? "prix");
  const [max, setMax] = useState(initial.max ?? "");
  const [excl, setExcl] = useState<Exclusion[]>(initial.sans ? (initial.sans.split(",") as Exclusion[]) : []);
  const [pregnant, setPregnant] = useState(initial.grossesse === "1");
  const [minScore, setMinScore] = useState(Number(initial.score ?? 0));
  const [sort, setSort] = useState<Sort>((initial.sort as Sort) ?? "pertinence");
  const [open, setOpen] = useState<Panel | null>(null);
  const [lockH, setLockH] = useState<number | null>(null);
  useEffect(() => {
    setLockH(open ? (resultsRef.current?.offsetHeight ?? null) : null);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  // Sur téléphone, le panneau s'ouvre en bas de l'écran (rendu à la racine de la page)
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    if (!open || !mobile) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open, mobile]);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Filtres dans l'adresse de la page (lien partageable)
  useEffect(() => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (cat) params.set("cat", cat);
    if (skin) params.set("peau", skin);
    if (concern) params.set("concern", concern);
    if (basis !== "prix") params.set("basis", basis);
    if (max) params.set("max", max);
    if (excl.length) params.set("sans", excl.join(","));
    if (pregnant) params.set("grossesse", "1");
    if (minScore) params.set("score", String(minScore));
    if (sort !== "pertinence") params.set("sort", sort);
    const qs = params.toString();
    // Attendre que le doigt s'arrête : Safari bloque la page au-delà de 100 changements d'adresse en 10 s
    const t = window.setTimeout(() => {
      try {
        window.history.replaceState(window.history.state, "", qs ? `?${qs}` : window.location.pathname);
      } catch {}
    }, 400);
    return () => window.clearTimeout(t);
  }, [q, cat, skin, concern, basis, max, excl, pregnant, minScore, sort]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const applyProfile = () => {
    setSkin(profile.skinType ?? "");
    setConcern(profile.concerns[0] ?? "");
    setPregnant(profile.pregnant);
    if (profile.noFragrance) setExcl((xs) => (xs.includes("parfum") ? xs : [...xs, "parfum"]));
    if (profile.maxPrice) {
      setBasis("prix");
      setMax(String(profile.maxPrice));
    }
  };

  const effectiveProfile = useMemo(
    () => ({
      ...profile,
      skinType: skin || profile.skinType,
      concerns: concern ? [concern, ...profile.concerns.filter((c) => c !== concern)] : profile.concerns,
      pregnant: pregnant || profile.pregnant,
    }),
    [profile, skin, concern, pregnant],
  );
  const personalized = isSet || !!skin || !!concern;

  // Tous les filtres sauf la catégorie (pour compter les produits de chaque tuile)
  const filtered = useMemo(() => {
    const nq = norm(q);
    const hi = max === "" ? Infinity : Number(max);
    return PRODUCTS.filter((p) => {
      const a = analyzeProduct(p);
      if (nq) {
        const hay = norm(`${p.name} ${p.brand} ${CATEGORIES[p.category]} ${p.inci} ${a.items.map((i) => i.ingredient?.name ?? "").join(" ")}`);
        if (!nq.split(" ").every((w) => hay.includes(w))) return false;
      }
      if (skin && a.compat[skin] < 60) return false;
      if (concern && !a.concerns.includes(concern)) return false;
      if (costFor(basis, p) > hi) return false;
      for (const e of excl) {
        if (e === "comedogene" ? a.comedogenic.length > 0 : hasFlag(a, e)) return false;
      }
      if (pregnant && a.pregnancy === "eviter") return false;
      if (a.score < minScore) return false;
      return true;
    });
  }, [q, skin, concern, basis, max, excl, pregnant, minScore]);

  const results = useMemo(() => {
    const list = filtered
      .filter((p) => !cat || p.category === cat)
      .map((p) => ({ p, a: analyzeProduct(p), m: personalized ? matchScore(p, effectiveProfile) : null }));
    const cmp: Record<Sort, (x: (typeof list)[number], y: (typeof list)[number]) => number> = {
      pertinence: (x, y) => (y.m ?? y.a.score) - (x.m ?? x.a.score),
      score: (x, y) => y.a.score - x.a.score,
      "prix-asc": (x, y) => x.p.price - y.p.price,
      "prix-desc": (x, y) => y.p.price - x.p.price,
      prix100: (x, y) => pricePer100ml(x.p) - pricePer100ml(y.p),
      mois: (x, y) => monthlyCost(x.p) - monthlyCost(y.p),
    };
    return list.sort(cmp[sort]);
  }, [filtered, cat, sort, personalized, effectiveProfile]);

  // Une photo par catégorie : le produit le mieux noté
  const tiles = useMemo(
    () =>
      (Object.keys(CATEGORIES) as Category[]).map((c) => {
        const inCat = PRODUCTS.filter((p) => p.category === c);
        return { c, count: filtered.filter((p) => p.category === c).length, total: inCat.length };
      }),
    [filtered],
  );

  const reset = () => {
    setQ(""); setSkin(""); setConcern(""); setBasis("prix"); setMax("");
    setExcl([]); setPregnant(false); setMinScore(0); setSort("pertinence");
  };

  const toggle = (e: Exclusion) => setExcl((xs) => (xs.includes(e) ? xs.filter((x) => x !== e) : [...xs, e]));
  const pickCat = (c: Category | "") => {
    setCat(c);
    if (window.innerWidth < 640) requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const active: { key: string; label: string; clear: () => void }[] = [
    ...(q ? [{ key: "q", label: `« ${q} »`, clear: () => setQ("") }] : []),
    ...(skin ? [{ key: "peau", label: `Peau ${SKIN_TYPES[skin].toLowerCase()}`, clear: () => setSkin("") }] : []),
    ...(concern ? [{ key: "besoin", label: CONCERNS[concern], clear: () => setConcern("") }] : []),
    ...(max ? [{ key: "budget", label: `Max ${eur(Number(max))} ${UNIT[basis]}`, clear: () => setMax("") }] : []),
    ...excl.map((e) => ({ key: e, label: EXCLUSIONS.find((x) => x.id === e)!.label, clear: () => toggle(e) })),
    ...(pregnant ? [{ key: "grossesse", label: "Compatible grossesse", clear: () => setPregnant(false) }] : []),
    ...(minScore ? [{ key: "score", label: `Note ${minScore}+`, clear: () => setMinScore(0) }] : []),
  ];
  const compoCount = excl.length + (pregnant ? 1 : 0) + (minScore ? 1 : 0);

  const pills: { id: Panel; label: string; value: string | null }[] = [
    { id: "peau", label: "Type de peau", value: skin ? SKIN_TYPES[skin] : null },
    { id: "besoin", label: "Besoin", value: concern ? CONCERNS[concern] : null },
    { id: "budget", label: "Budget", value: max ? `max ${eur(Number(max))}` : null },
    { id: "compo", label: "Composition", value: compoCount ? `${compoCount} critère${compoCount > 1 ? "s" : ""}` : null },
  ];

  const panelTitle: Record<Panel, string> = {
    peau: "Votre type de peau",
    besoin: "Votre besoin principal",
    budget: "Votre budget",
    compo: "Composition",
  };

  const panel = open && (
<>
                <div className="fixed inset-0 z-40 bg-ink/40 sm:bg-transparent" onClick={() => setOpen(null)} aria-hidden />
                <div
                  role="dialog"
                  aria-label={panelTitle[open]}
                  className="fade-up fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:absolute sm:inset-x-auto sm:bottom-auto sm:left-0 sm:top-full sm:mt-2 sm:w-[620px] sm:max-w-[calc(100vw-2rem)] sm:rounded-3xl sm:border sm:border-stone-200"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-serif text-xl">{panelTitle[open]}</h3>
                    <button onClick={() => setOpen(null)} aria-label="Fermer" className="rounded-full p-1.5 text-stone-500 hover:bg-stone-100">
                      <X className="h-5 w-5" />
                    </button>
                  </div>
  
                  {open === "peau" && <SkinPicker allowAll value={skin} onChange={setSkin} cols="sm:grid-cols-2" />}
                  {open === "besoin" && (
                    <div className="space-y-2">
                      <ChoiceCard compact selected={!concern} onClick={() => setConcern("")} title="Pas de besoin particulier" hint="Tous les produits" />
                      <ConcernPicker value={concern ? [concern] : []} onToggle={(c) => setConcern(concern === c ? "" : c)} cols="sm:grid-cols-2" />
                    </div>
                  )}
                  {open === "budget" && (
                    <div className="space-y-4">
                      <div className="flex rounded-full bg-stone-100 p-1 text-sm">
                        {(Object.keys(BASIS_LABEL) as Basis[]).map((b) => (
                          <button
                            key={b}
                            onClick={() => { setBasis(b); setMax(""); }}
                            className={`flex-1 rounded-full px-2 py-2 ${basis === b ? "bg-white font-medium shadow-sm" : "text-stone-600"}`}
                          >
                            {BASIS_LABEL[b]}
                          </button>
                        ))}
                      </div>
                      <BudgetSlider basis={basis} max={max} onChange={setMax} />
                      <p className="text-xs text-stone-500">
                        {basis === "prix"
                          ? "Le prix affiché en magasin."
                          : basis === "100ml"
                            ? "Pour comparer des flacons de tailles différentes."
                            : "Ce que le produit vous coûte vraiment chaque mois, selon sa durée d'utilisation."}
                      </p>
                    </div>
                  )}
                  {open === "compo" && (
                    <div className="space-y-5">
                      <div className="grid gap-2 sm:grid-cols-2">
                        {EXCLUSIONS.map((e) => (
                          <ChoiceCard key={e.id} compact selected={excl.includes(e.id)} onClick={() => toggle(e.id)} title={e.label} />
                        ))}
                        <ChoiceCard compact selected={pregnant} onClick={() => setPregnant(!pregnant)} icon={Baby} title="Compatible grossesse" hint="Exclut les actifs déconseillés" />
                      </div>
                      <div>
                        <div className="label">Note de composition minimale</div>
                        <div className="flex rounded-full bg-stone-100 p-1 text-sm">
                          {SCORE_STEPS.map((s) => (
                            <button key={s} onClick={() => setMinScore(s)} className={`flex-1 rounded-full px-2 py-2 ${minScore === s ? "bg-white font-medium shadow-sm" : "text-stone-600"}`}>
                              {s ? `${s}+` : "Toutes"}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
  
                  <div className="sticky -bottom-5 -mx-5 -mb-5 mt-5 flex items-center justify-between gap-3 border-t border-stone-100 bg-white px-5 py-4">
                    <button
                      onClick={() => {
                        if (open === "peau") setSkin("");
                        if (open === "besoin") setConcern("");
                        if (open === "budget") setMax("");
                        if (open === "compo") { setExcl([]); setPregnant(false); setMinScore(0); }
                      }}
                      className="text-sm text-stone-600 underline-offset-2 hover:underline"
                    >
                      Effacer
                    </button>
                    <button onClick={() => setOpen(null)} className="btn-primary">
                      Voir {results.length} produit{results.length > 1 ? "s" : ""}
                    </button>
                  </div>
                </div>
              </>
  );

  return (
    <div className="mt-8 space-y-10">
      {/* 1. Type de soin */}
      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-stone-500">Choisissez un type de soin</p>
          <button onClick={() => { haptic(); pickCat(""); }} className={`shrink-0 rounded-full px-3 py-1.5 text-sm transition ${cat === "" ? "bg-ink text-white" : "text-stone-600 ring-1 ring-stone-300 hover:ring-stone-500"}`}>
            Tous · {filtered.length}
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:grid-cols-9">
          {tiles.map(({ c, count }) => (
            <CategoryKey key={c} selected={cat === c} onClick={() => pickCat(cat === c ? "" : c)} label={CATEGORIES[c]} count={count} icon={CAT_ICON[c]} />
          ))}
        </div>
      </section>

      {/* 2. Affiner */}
      <section ref={resultsRef} className="scroll-mt-28" style={lockH ? { minHeight: lockH, overflowAnchor: "none" } : undefined}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl">{cat ? CATEGORIES[cat] : "Tous les soins"}</h2>
            <p className="mt-0.5 text-sm text-stone-600">
              {results.length} produit{results.length > 1 ? "s" : ""}
              {results.length > 0 && <> · de {eur(Math.min(...results.map((r) => r.p.price)))} à {eur(Math.max(...results.map((r) => r.p.price)))}</>}
            </p>
          </div>
          <label className="relative inline-flex items-center gap-2 text-sm text-stone-600">
            Trier par
            <select
              className="appearance-none rounded-full border border-stone-200 bg-white py-2 pl-3.5 pr-9 font-medium text-ink outline-none focus:border-blush-500"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
            >
              <option value="pertinence">{personalized ? "Le plus adapté à ma peau" : "Pertinence"}</option>
              <option value="score">Meilleure composition</option>
              <option value="prix-asc">Prix croissant</option>
              <option value="prix-desc">Prix décroissant</option>
              <option value="prix100">Prix au 100 ml</option>
              <option value="mois">Coût par mois</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-stone-500" />
          </label>
        </div>

        <div className="relative mt-4">
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {isSet && !skin && (
              <button onClick={applyProfile} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white max-sm:min-h-11">
                <UserRound className="h-4 w-4" /> Pour ma peau
              </button>
            )}
            {pills.map((p) => (
              <button
                key={p.id}
                onClick={() => setOpen(open === p.id ? null : p.id)}
                aria-expanded={open === p.id}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition max-sm:min-h-11 ${
                  p.value ? "border-ink bg-white font-medium text-ink shadow-[0_0_0_1px_var(--color-ink)]" : "border-stone-200 bg-white text-stone-700 hover:border-stone-400"
                }`}
              >
                {p.value ?? p.label}
                <ChevronDown className={`h-4 w-4 text-stone-500 transition ${open === p.id ? "rotate-180" : ""}`} />
              </button>
            ))}
          </div>

          {open && (mobile ? createPortal(panel, document.body) : panel)}
        </div>

        {active.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {active.map((f) => (
              <button key={f.key} onClick={f.clear} className="inline-flex items-center gap-1 rounded-full bg-blush-100/80 px-3 py-1 text-xs font-medium text-blush-700 hover:bg-blush-200">
                {f.label} <X className="h-3 w-3" />
              </button>
            ))}
            <button onClick={reset} className="px-1 text-xs text-stone-600 underline-offset-2 hover:underline">Tout effacer</button>
          </div>
        )}

        {/* 3. Résultats */}
        <div className="mt-6">
          {results.length ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {results.map(({ p, m }) => (
                <ProductCard key={p.slug} product={p} match={m} />
              ))}
            </div>
          ) : (
            <div className="card p-10 text-center">
              <p className="font-medium">Aucun produit ne correspond.</p>
              <p className="mt-1 text-sm text-stone-600">Essayez d&apos;élargir votre budget ou de retirer un critère.</p>
              <button onClick={reset} className="btn-ghost mt-4">Retirer tous les filtres</button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Recherche d'un produit précis (plus bas : la plupart des visiteuses passent par les catégories) */}
      <section className="rounded-[1.6rem] bg-white p-6 ring-1 ring-stone-200/80 sm:p-8">
        <h2 className="font-serif text-2xl">Vous cherchez un produit précis ?</h2>
        <p className="mt-1 text-sm text-stone-600">Tapez son nom, sa marque ou un ingrédient : la liste au-dessus se met à jour.</p>
        <form
          className="mt-4 flex max-w-2xl gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            (document.activeElement as HTMLElement | null)?.blur();
            resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
            <input
              className="w-full rounded-full border border-stone-200 bg-white py-3.5 pl-12 pr-11 text-base outline-none transition focus:border-blush-500 focus:ring-4 focus:ring-blush-100"
              aria-label="Rechercher un produit, une marque ou un ingrédient"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="CeraVe, niacinamide…"
              enterKeyHint="search"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Effacer la recherche" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-stone-500 hover:bg-stone-100">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <button className="btn-primary shrink-0 px-5!">Voir</button>
        </form>
        <Link href="/analyser" className="mt-3 inline-flex items-center gap-1.5 py-2 text-sm text-stone-600 hover:text-ink hover:underline">
          <ScanLine className="h-4 w-4" /> Pas dans la liste ? Scannez sa composition
        </Link>
      </section>

      {/* 4. Informations utiles */}
      <section className="grid gap-4 border-t border-stone-200 pt-10 lg:grid-cols-[1.1fr_1fr]">
        {cat ? (
          <div className="card p-6">
            <h2 className="font-serif text-2xl">Bien choisir : {CATEGORIES[cat].toLowerCase()}</h2>
            <ul className="mt-4 space-y-3">
              {CAT_TIPS[cat].map((t) => (
                <li key={t} className="flex gap-3 text-sm leading-relaxed text-stone-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blush-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="card p-6">
            <h2 className="font-serif text-2xl">Par où commencer ?</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">
              Une routine de base tient en trois gestes : un <button onClick={() => pickCat("nettoyant")} className="font-medium underline underline-offset-2">nettoyant</button> doux, un{" "}
              <button onClick={() => pickCat("hydratant")} className="font-medium underline underline-offset-2">hydratant</button> adapté à votre peau et une{" "}
              <button onClick={() => pickCat("spf")} className="font-medium underline underline-offset-2">protection solaire</button> le matin. Le sérum vient ensuite, pour traiter une préoccupation précise.
            </p>
            <Link href="/routine" className="btn-primary mt-5">Composer ma routine</Link>
          </div>
        )}
        <div className="card divide-y divide-stone-100 p-6">
          <h2 className="pb-3 font-serif text-2xl">Comment lire une fiche</h2>
          <InfoRow icon={ShieldCheck} title="La note sur 100">
            Calculée à partir de chaque ingrédient de la liste INCI : actifs reconnus, parfums et allergènes, potentiel irritant ou comédogène.
          </InfoRow>
          <InfoRow icon={UserRound} title="« % pour vous »">
            La compatibilité avec votre type de peau et vos besoins, si vous avez rempli votre profil.
          </InfoRow>
          <InfoRow icon={Euro} title="Prix au 100 ml et par mois">
            Pour comparer des flacons de tailles différentes et savoir ce qu&apos;un produit coûte vraiment à l&apos;usage.
          </InfoRow>
        </div>
      </section>
    </div>
  );
}

/** Touche de catégorie : icône, léger relief 3D qui suit la souris, enfoncement et vibration au toucher. */
export function CategoryKey({ selected, onClick, label, count, icon: Icon }: { selected: boolean; onClick: () => void; label: string; count: number; icon: LucideIcon }) {
  const ref = useRef<HTMLButtonElement>(null);
  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(600px) rotateX(${y * -14}deg) rotateY(${x * 14}deg) translateY(-2px)`;
  };
  const reset = () => ref.current && (ref.current.style.transform = "");
  return (
    <button
      ref={ref}
      onClick={() => { haptic(); onClick(); }}
      onPointerMove={tilt}
      onPointerLeave={reset}
      aria-pressed={selected}
      className={`key-3d group relative flex flex-col items-center justify-center gap-2 rounded-2xl px-2 pb-3 pt-4 text-center ${
        selected ? "key-on bg-ink text-white" : "bg-white text-ink"
      }`}
    >
      <span
        className={`flex h-12 w-12 items-center justify-center rounded-full transition duration-300 group-hover:scale-110 ${
          selected ? "bg-white/12 text-blush-200" : "bg-gradient-to-b from-blush-50 to-blush-100 text-blush-700"
        }`}
      >
        <Icon className="h-6 w-6" strokeWidth={1.5} />
      </span>
      <span className="text-[13px] font-medium leading-tight">{label}</span>
      <span className={`text-[11px] ${selected ? "text-white/60" : "text-stone-500"}`}>{count} produit{count > 1 ? "s" : ""}</span>
    </button>
  );
}

function InfoRow({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 py-3 last:pb-0">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-blush-600" strokeWidth={1.7} />
      <div>
        <div className="text-sm font-medium">{title}</div>
        <p className="mt-0.5 text-sm leading-relaxed text-stone-600">{children}</p>
      </div>
    </div>
  );
}
