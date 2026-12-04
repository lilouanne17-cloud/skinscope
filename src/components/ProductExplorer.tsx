"use client";

import { SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { PRODUCTS } from "@/data/products";
import { analyzeProduct, hasFlag, norm } from "@/lib/analyze";
import { CATEGORIES, CONCERNS, SKIN_TYPES } from "@/lib/labels";
import { matchScore } from "@/lib/match";
import { eur, monthlyCost, pricePer100ml } from "@/lib/pricing";
import type { Category, Concern, Flag, SkinType } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { useProfile } from "./ProfileProvider";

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
const PRICE_MAX = Math.ceil(Math.max(...PRODUCTS.map((p) => p.price)) / 10) * 10;

function costFor(basis: Basis, p: (typeof PRODUCTS)[number]) {
  return basis === "prix" ? p.price : basis === "100ml" ? pricePer100ml(p) : monthlyCost(p);
}

export function ProductExplorer({ initial }: { initial: Record<string, string | undefined> }) {
  const { profile, isSet } = useProfile();
  const [q, setQ] = useState(initial.q ?? "");
  const [cat, setCat] = useState<Category | "">((initial.cat as Category) ?? "");
  const [skin, setSkin] = useState<SkinType | "">((initial.peau as SkinType) ?? "");
  const [concern, setConcern] = useState<Concern | "">((initial.concern as Concern) ?? "");
  const [basis, setBasis] = useState<Basis>((initial.basis as Basis) ?? "prix");
  const [min, setMin] = useState(initial.min ?? "");
  const [max, setMax] = useState(initial.max ?? "");
  const [excl, setExcl] = useState<Exclusion[]>(initial.sans ? (initial.sans.split(",") as Exclusion[]) : []);
  const [pregnant, setPregnant] = useState(initial.grossesse === "1");
  const [minScore, setMinScore] = useState(Number(initial.score ?? 0));
  const [sort, setSort] = useState<Sort>((initial.sort as Sort) ?? "pertinence");

  // Synchronise les filtres dans l'URL (partageable)
  useEffect(() => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (cat) params.set("cat", cat);
    if (skin) params.set("peau", skin);
    if (concern) params.set("concern", concern);
    if (basis !== "prix") params.set("basis", basis);
    if (min) params.set("min", min);
    if (max) params.set("max", max);
    if (excl.length) params.set("sans", excl.join(","));
    if (pregnant) params.set("grossesse", "1");
    if (minScore) params.set("score", String(minScore));
    if (sort !== "pertinence") params.set("sort", sort);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [q, cat, skin, concern, basis, min, max, excl, pregnant, minScore, sort]);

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

  const results = useMemo(() => {
    const nq = norm(q);
    const lo = min === "" ? -Infinity : Number(min);
    const hi = max === "" ? Infinity : Number(max);
    const list = PRODUCTS.filter((p) => {
      const a = analyzeProduct(p);
      if (nq) {
        const hay = norm(`${p.name} ${p.brand} ${CATEGORIES[p.category]} ${p.inci} ${a.items.map((i) => i.ingredient?.name ?? "").join(" ")}`);
        if (!nq.split(" ").every((w) => hay.includes(w))) return false;
      }
      if (cat && p.category !== cat) return false;
      if (skin && a.compat[skin] < 60) return false;
      if (concern && !a.concerns.includes(concern)) return false;
      const c = costFor(basis, p);
      if (c < lo || c > hi) return false;
      for (const e of excl) {
        if (e === "comedogene" ? a.comedogenic.length > 0 : hasFlag(a, e)) return false;
      }
      if (pregnant && a.pregnancy === "eviter") return false;
      if (a.score < minScore) return false;
      return true;
    }).map((p) => ({ p, a: analyzeProduct(p), m: personalized ? matchScore(p, effectiveProfile) : null }));

    const cmp: Record<Sort, (x: (typeof list)[number], y: (typeof list)[number]) => number> = {
      pertinence: (x, y) => (y.m ?? y.a.score) - (x.m ?? x.a.score),
      score: (x, y) => y.a.score - x.a.score,
      "prix-asc": (x, y) => x.p.price - y.p.price,
      "prix-desc": (x, y) => y.p.price - x.p.price,
      prix100: (x, y) => pricePer100ml(x.p) - pricePer100ml(y.p),
      mois: (x, y) => monthlyCost(x.p) - monthlyCost(y.p),
    };
    return list.sort(cmp[sort]);
  }, [q, cat, skin, concern, basis, min, max, excl, pregnant, minScore, sort, personalized, effectiveProfile]);

  const reset = () => {
    setQ(""); setCat(""); setSkin(""); setConcern(""); setBasis("prix"); setMin(""); setMax("");
    setExcl([]); setPregnant(false); setMinScore(0); setSort("pertinence");
  };

  const [showFilters, setShowFilters] = useState(false);
  const activeFilters = [q, skin, concern, min, max, pregnant, minScore > 0, basis !== "prix"].filter(Boolean).length + excl.length;

  const toggle = (e: Exclusion) => setExcl((xs) => (xs.includes(e) ? xs.filter((x) => x !== e) : [...xs, e]));

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
      <button onClick={() => setShowFilters((v) => !v)} className="btn-ghost lg:hidden" aria-expanded={showFilters}>
        <SlidersHorizontal className="h-4 w-4" />
        {showFilters ? "Masquer les filtres" : `Filtres${activeFilters ? ` (${activeFilters})` : ""}`}
      </button>
      <aside className={`space-y-5 lg:sticky lg:top-20 lg:self-start ${showFilters ? "" : "max-lg:hidden"}`}>
        <div className="card space-y-4 p-4">
          <div>
            <label className="label">Recherche</label>
            <input className="input" aria-label="Rechercher un produit" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ex. niacinamide, Basique…" />
          </div>
          <div>
            <label className="label">Type de peau</label>
            <select className="input" aria-label="Type de peau" value={skin} onChange={(e) => setSkin(e.target.value as SkinType)}>
              <option value="">Tous</option>
              {Object.entries(SKIN_TYPES).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Préoccupation</label>
            <select className="input" aria-label="Préoccupation" value={concern} onChange={(e) => setConcern(e.target.value as Concern)}>
              <option value="">Toutes</option>
              {Object.entries(CONCERNS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
          {isSet && (
            <button onClick={applyProfile} className="btn-ghost w-full py-1.5!">Appliquer mon profil</button>
          )}
        </div>

        <div className="card space-y-3 p-4">
          <div className="label">Budget</div>
          <div className="flex rounded-full bg-stone-100 p-1 text-xs">
            {(Object.keys(BASIS_LABEL) as Basis[]).map((b) => (
              <button
                key={b}
                onClick={() => setBasis(b)}
                className={`flex-1 rounded-full px-2 py-1 max-sm:py-2.5 ${basis === b ? "bg-white font-medium shadow-sm" : "text-stone-600"}`}
              >
                {b === "prix" ? "Produit" : b === "100ml" ? "/100 ml" : "/mois"}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input className="input" type="number" min={0} aria-label="Prix minimum" placeholder="Min €" value={min} onChange={(e) => setMin(e.target.value)} />
            <span className="text-stone-500">–</span>
            <input className="input" type="number" min={0} aria-label="Prix maximum" placeholder="Max €" value={max} onChange={(e) => setMax(e.target.value)} />
          </div>
          {basis === "prix" && (
            <input
              type="range" min={5} max={PRICE_MAX} step={1} value={max === "" ? PRICE_MAX : Number(max)}
              onChange={(e) => setMax(Number(e.target.value) >= PRICE_MAX ? "" : e.target.value)}
              aria-label="Prix maximum"
              className="w-full accent-blush-600"
            />
          )}
          <div className="flex flex-wrap gap-1">
            {[10, 20, 30, 50].map((v) => (
              <button key={v} onClick={() => { setBasis("prix"); setMin(""); setMax(String(v)); }} className={max === String(v) && basis === "prix" ? "chip-on text-xs!" : "chip-off text-xs!"}>
                ≤ {v} €
              </button>
            ))}
          </div>
          <p className="text-xs text-stone-500">Filtre sur : {BASIS_LABEL[basis].toLowerCase()}.</p>
        </div>

        <div className="card space-y-3 p-4">
          <div className="label">Composition</div>
          <div className="flex flex-wrap gap-1.5">
            {EXCLUSIONS.map((e) => (
              <button key={e.id} onClick={() => toggle(e.id)} className={excl.includes(e.id) ? "chip-on text-xs!" : "chip-off text-xs!"}>
                {e.label}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={pregnant} onChange={(e) => setPregnant(e.target.checked)} className="accent-blush-600" />
            Compatible grossesse
          </label>
          <div>
            <div className="flex justify-between text-xs text-stone-600">
              <span>Score minimum</span>
              <span className="font-semibold">{minScore}</span>
            </div>
            <input type="range" min={0} max={90} step={5} value={minScore} onChange={(e) => setMinScore(Number(e.target.value))} aria-label="Note minimale" className="w-full accent-blush-600" />
          </div>
        </div>
        <button onClick={reset} className="text-sm text-stone-500 hover:underline">Réinitialiser les filtres</button>
      </aside>

      <section className="min-w-0">
        <div className="-mx-4 mb-4 flex gap-1.5 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&>*]:shrink-0">
          <button onClick={() => setCat("")} className={cat === "" ? "chip-on" : "chip-off"}>Tout</button>
          {(Object.keys(CATEGORIES) as Category[]).map((c) => (
            <button key={c} onClick={() => setCat(c)} className={cat === c ? "chip-on" : "chip-off"}>{CATEGORIES[c]}</button>
          ))}
        </div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-stone-600">
            <strong>{results.length}</strong> produit{results.length > 1 ? "s" : ""}
            {results.length > 0 && (
              <> · de {eur(Math.min(...results.map((r) => r.p.price)))} à {eur(Math.max(...results.map((r) => r.p.price)))}</>
            )}
          </p>
          <select className="input w-auto!" aria-label="Trier par" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="pertinence">{personalized ? "Pertinence pour ma peau" : "Pertinence"}</option>
            <option value="score">Meilleur score composition</option>
            <option value="prix-asc">Prix croissant</option>
            <option value="prix-desc">Prix décroissant</option>
            <option value="prix100">Prix au 100 ml</option>
            <option value="mois">Coût mensuel</option>
          </select>
        </div>
        {results.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {results.map(({ p, m }) => (
              <ProductCard key={p.slug} product={p} match={m} />
            ))}
          </div>
        ) : (
          <div className="card p-10 text-center text-stone-500">
            Aucun produit ne correspond. Essayez d&apos;élargir votre budget ou de retirer un filtre.
          </div>
        )}
      </section>
    </div>
  );
}
