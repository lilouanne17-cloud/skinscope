"use client";

import { Bath, ChevronDown, Droplets, FlaskConical, Sparkles, SprayCan, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { HAIR_PRODUCTS } from "@/data/hair-products";
import { haptic } from "@/lib/haptic";
import {
  HAIR_CATEGORY,
  HAIR_CONCERNS,
  SCALP,
  TEXTURE,
  hairReport,
  type HairCategory,
  type HairConcern,
  type HairProduct,
  type HairTexture,
  type Scalp,
} from "@/lib/hair";
import { eur } from "@/lib/pricing";
import { CategoryKey } from "./ProductExplorer";
import { scoreColor } from "./ui";

export const HAIR_ICON: Record<HairCategory, LucideIcon> = {
  shampoing: Bath,
  "apres-shampoing": Droplets,
  masque: FlaskConical,
  "sans-rincage": SprayCan,
  huile: Sparkles,
};

type Sort = "pertinence" | "douceur" | "prix-asc" | "prix-desc" | "prix100";

const per100 = (p: HairProduct) => (p.price / p.volume) * 100;

export function HairExplorer() {
  const [cat, setCat] = useState<HairCategory | "">("");
  const [scalp, setScalp] = useState<Scalp | "">("");
  const [texture, setTexture] = useState<HairTexture | "">("");
  const [concern, setConcern] = useState<HairConcern | "">("");
  const [noSulfate, setNoSulfate] = useState(false);
  const [sort, setSort] = useState<Sort>("pertinence");

  const all = useMemo(() => HAIR_PRODUCTS.map((p) => ({ p, r: hairReport(p.inci) })), []);
  const filtered = all.filter(
    ({ p, r }) =>
      (!scalp || p.category !== "shampoing" || p.scalp.includes(scalp)) &&
      (!texture || p.hair.includes(texture)) &&
      (!concern || p.concerns.includes(concern)) &&
      (!noSulfate || !r.flags.sulfate),
  );
  const results = filtered
    .filter(({ p }) => !cat || p.category === cat)
    .sort((a, b) =>
      sort === "douceur" ? b.r.douceur - a.r.douceur
      : sort === "prix-asc" ? a.p.price - b.p.price
      : sort === "prix-desc" ? b.p.price - a.p.price
      : sort === "prix100" ? per100(a.p) - per100(b.p)
      : 0,
    );
  const cats = Object.keys(HAIR_CATEGORY) as HairCategory[];

  return (
    <div className="mt-8 space-y-10">
      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-stone-500">Choisissez un type de soin</p>
          <button onClick={() => { haptic(); setCat(""); }} className={`shrink-0 rounded-full px-3 py-1.5 text-sm transition ${cat === "" ? "bg-ink text-white" : "text-stone-600 ring-1 ring-stone-300 hover:ring-stone-500"}`}>
            Tous · {filtered.length}
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-3">
          {cats.map((c) => (
            <CategoryKey key={c} selected={cat === c} onClick={() => setCat(cat === c ? "" : c)} label={HAIR_CATEGORY[c]} count={filtered.filter(({ p }) => p.category === c).length} icon={HAIR_ICON[c]} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl">{cat ? HAIR_CATEGORY[cat] : "Tous les soins cheveux"}</h2>
            <p className="mt-0.5 text-sm text-stone-600">{results.length} produit{results.length > 1 ? "s" : ""}</p>
          </div>
          <label className="relative inline-flex items-center gap-2 text-sm text-stone-600">
            Trier par
            <select className="appearance-none rounded-full border border-stone-200 bg-white py-2 pl-3.5 pr-9 font-medium text-ink outline-none focus:border-blush-500" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="pertinence">Pertinence</option>
              <option value="douceur">Formule la plus douce</option>
              <option value="prix-asc">Prix croissant</option>
              <option value="prix-desc">Prix décroissant</option>
              <option value="prix100">Prix au 100 ml</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-stone-500" />
          </label>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Select label="Cuir chevelu" value={scalp} onChange={(v) => setScalp(v as Scalp | "")} options={Object.entries(SCALP).map(([k, v]) => [k, v.label])} />
          <Select label="Type de cheveux" value={texture} onChange={(v) => setTexture(v as HairTexture | "")} options={Object.entries(TEXTURE).map(([k, v]) => [k, v.label])} />
          <Select label="Besoin" value={concern} onChange={(v) => setConcern(v as HairConcern | "")} options={Object.entries(HAIR_CONCERNS).map(([k, v]) => [k, v.label])} />
        </div>
        <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-sm text-stone-700">
          <input type="checkbox" checked={noSulfate} onChange={(e) => setNoSulfate(e.target.checked)} className="h-4 w-4 accent-ink" />
          Sans sulfates uniquement
        </label>

        {results.length ? (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {results.map(({ p, r }) => (
              <HairCard key={p.slug} p={p} douceur={r.douceur} sulfate={r.flags.sulfate} />
            ))}
          </div>
        ) : (
          <p className="mt-6 rounded-2xl bg-white p-6 text-center text-sm text-stone-600 ring-1 ring-stone-200">Aucun produit avec ces critères. Retirez un filtre pour en voir plus.</p>
        )}
      </section>
    </div>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`w-full appearance-none rounded-full border bg-white py-2.5 pl-4 pr-9 text-sm outline-none max-sm:min-h-11 ${value ? "border-ink font-medium text-ink" : "border-stone-200 text-stone-600"}`}>
        <option value="">{label} : tous</option>
        {options.map(([k, l]) => (
          <option key={k} value={k}>{label} : {l}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
    </label>
  );
}

export function HairCard({ p, douceur, sulfate }: { p: HairProduct; douceur: number; sulfate: boolean }) {
  const c = scoreColor(douceur);
  return (
    <Link href={`/produits/cheveux/${p.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden border-b border-stone-100 bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-[1.03]" />
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-xs font-semibold shadow-sm ring-1 ring-black/5">
          <span className={`h-2 w-2 rounded-full ${c.bg}`} />
          {douceur}
          <span className="font-normal text-stone-500">douceur</span>
        </span>
        {!sulfate && p.category === "shampoing" && (
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-blush-50 px-2 py-0.5 text-[11px] font-medium text-blush-700">Sans sulfates</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="text-[11px] uppercase tracking-wide text-stone-500">{p.brand}</div>
        <div className="mt-0.5 line-clamp-2 text-sm font-medium leading-snug sm:text-[15px]">{p.name}</div>
        <div className="mt-1 text-xs text-stone-500">{HAIR_CATEGORY[p.category]} · {p.volume} ml</div>
        <div className="mt-auto pt-3">
          <div className="font-semibold">{eur(p.price)}</div>
          <div className="text-[11px] text-stone-500">{eur(per100(p))} / 100 ml</div>
        </div>
      </div>
    </Link>
  );
}
