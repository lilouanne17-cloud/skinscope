"use client";

import { ArrowRight, Check, Lock, Plus, Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { PRODUCT_BY_SLUG, PRODUCTS } from "@/data/products";
import { analyzeProduct, norm } from "@/lib/analyze";
import { compatibility, productSide } from "@/lib/compat";
import { CATEGORIES, CONCERNS, SKIN_TYPES } from "@/lib/labels";
import { matchScore } from "@/lib/match";
import type { Product, Profile } from "@/lib/types";
import { ProductThumb } from "./ui";

const MAX = 8;

/* ---------- Question : « Quels produits utilisez-vous déjà ? » (fond noir) ---------- */

export function OwnedPicker({ value, onChange, onNext }: { value: string[]; onChange: (v: string[]) => void; onNext: () => void }) {
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const words = norm(q).split(" ").filter(Boolean);
    if (!words.length || norm(q).length < 2) return [];
    return PRODUCTS.filter((p) => {
      const hay = norm(`${p.brand} ${p.name} ${CATEGORIES[p.category]}`);
      return words.every((w) => hay.includes(w));
    }).slice(0, 6);
  }, [q]);

  const toggle = (slug: string) => {
    onChange(value.includes(slug) ? value.filter((s) => s !== slug) : value.length >= MAX ? value : [...value, slug]);
  };

  return (
    <div className="mt-8">
      <label className="flex items-center gap-3 rounded-2xl bg-white/[0.06] px-4 ring-1 ring-white/15 transition focus-within:ring-white/50">
        <Search className="h-5 w-5 shrink-0 text-white/50" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Nom ou marque : CeraVe, sérum…"
          aria-label="Chercher un produit"
          className="w-full bg-transparent py-4 text-base text-white outline-none! placeholder:text-white/40"
        />
        {q && (
          <button onClick={() => setQ("")} aria-label="Effacer" className="-mr-2 p-2 text-white/50 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        )}
      </label>

      {results.length > 0 && (
        <ul className="mt-2 space-y-1.5">
          {results.map((p, i) => {
            const on = value.includes(p.slug);
            return (
              <li key={p.slug} className="card-in" style={{ animationDelay: `${i * 0.04}s` }}>
                <button
                  onClick={() => toggle(p.slug)}
                  className={`flex w-full items-center gap-3 rounded-2xl p-2.5 pr-4 text-left ring-1 transition active:scale-[.98] ${
                    on ? "bg-white text-noir ring-white" : "bg-white/[0.045] text-white ring-white/10 hover:bg-white/[0.08]"
                  }`}
                >
                  <ProductThumb category={p.category} brand={p.brand} image={p.image} className="h-12 w-12 shrink-0 rounded-xl! bg-white" sizes="48px" />
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-xs uppercase tracking-wide ${on ? "text-stone-500" : "text-white/50"}`}>{p.brand}</span>
                    <span className="block truncate text-sm font-medium">{p.name}</span>
                  </span>
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${on ? "bg-noir text-white" : "bg-white/10 text-white"}`}>
                    {on ? <Check className="h-4 w-4" strokeWidth={2.6} /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {norm(q).length >= 2 && !results.length && (
        <p className="mt-3 text-sm text-white/50">Aucun produit de notre catalogue ne correspond. Vous pourrez le scanner plus tard depuis la page Ingrédients.</p>
      )}

      {value.length > 0 && (
        <div className="mt-6">
          <p className="text-sm text-white/50">Dans votre salle de bain ({value.length})</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {value.map((slug) => {
              const p = PRODUCT_BY_SLUG.get(slug);
              if (!p) return null;
              return (
                <li key={slug} className="flex items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-1.5 text-sm ring-1 ring-white/15">
                  <ProductThumb category={p.category} brand={p.brand} image={p.image} className="h-7 w-7 rounded-full! bg-white" sizes="28px" />
                  <span className="max-w-[12rem] truncate">{p.name}</span>
                  <button onClick={() => toggle(slug)} aria-label={`Retirer ${p.name}`} className="rounded-full p-1 text-white/60 hover:bg-white/10 hover:text-white">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <button onClick={onNext} className="btn mt-8 w-full bg-white py-4! text-base! text-noir hover:bg-blush-100">
        {value.length ? "Continuer" : "Passer cette question"}
        <ArrowRight className="h-4 w-4" />
      </button>
      {!value.length && <p className="mt-3 text-center text-sm text-white/45">Seuls les produits de notre catalogue sont proposés pour l&apos;instant.</p>}
    </div>
  );
}

/* ---------- Résultat : avis sur les produits déjà utilisés ---------- */

type Verdict = { label: string; cls: string; text: string };

function verdictFor(p: Product, profile: Profile): Verdict {
  const a = analyzeProduct(p);
  const skin = profile.skinType ?? "normale";
  if (profile.pregnant && a.pregnancy === "eviter")
    return { label: "À mettre de côté", cls: "bg-rose-50 text-rose-800 ring-rose-200", text: "Contient un actif déconseillé pendant la grossesse." };
  if (profile.noFragrance && a.flags.parfum?.length)
    return { label: "À remplacer", cls: "bg-rose-50 text-rose-800 ring-rose-200", text: "Contient du parfum, que vous préférez éviter." };
  if (a.compat[skin] < 55)
    return { label: "Peu adapté", cls: "bg-amber-50 text-amber-800 ring-amber-200", text: `Sa formule ne convient pas bien à une peau ${SKIN_TYPES[skin].toLowerCase()}.` };
  const covered = profile.concerns.filter((c) => a.concerns.includes(c));
  const score = matchScore(p, profile);
  if (score >= 65)
    return {
      label: "À garder",
      cls: "bg-emerald-50 text-emerald-800 ring-emerald-200",
      text: covered.length ? `Convient à votre peau et agit sur : ${covered.map((c) => CONCERNS[c].toLowerCase()).join(", ")}.` : "Convient à votre peau.",
    };
  return { label: "Correct", cls: "bg-stone-100 text-stone-700 ring-stone-200", text: "Convient, mais d'autres formules répondent mieux à vos besoins." };
}

export function OwnedReview({ owned, profile, inRoutine = [], locked = false }: { owned: string[]; profile: Profile; inRoutine?: string[]; locked?: boolean }) {
  const products = owned.map((s) => PRODUCT_BY_SLUG.get(s)).filter(Boolean) as Product[];

  // Produits qui ne vont pas bien ensemble
  const clashes = useMemo(() => {
    const out: { a: Product; b: Product; title: string; tip?: string; level: string }[] = [];
    for (let i = 0; i < products.length; i++)
      for (let j = i + 1; j < products.length; j++) {
        const r = compatibility(productSide(products[i]), productSide(products[j]));
        if (r.level === "eviter" || r.level === "precaution") out.push({ a: products[i], b: products[j], title: r.reasons[0].title, tip: r.reasons[0].tip, level: r.level });
      }
    return out;
  }, [owned.join()]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="card p-5">
      <div className="label">Vos produits actuels</div>
      <ul className="mt-2 divide-y divide-stone-100">
        {products.map((p) => {
          const v = verdictFor(p, profile);
          return (
            <li key={p.slug} className="flex items-start gap-3 py-3">
              <ProductThumb category={p.category} brand={p.brand} image={p.image} className="h-12 w-12 shrink-0 rounded-xl!" sizes="48px" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <Link href={`/produits/${p.slug}`} className="text-sm font-medium hover:underline">{p.name}</Link>
                  {locked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-500 ring-1 ring-stone-200"><Lock className="h-3 w-3" />Verdict Premium</span>
                  ) : (
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ring-1 ${v.cls}`}>{v.label}</span>
                  )}
                </div>
                {locked ? (
                  <div className="mt-2 h-2.5 w-2/3 rounded-full bg-stone-200" />
                ) : (
                  <p className="mt-0.5 text-sm text-stone-600">
                    {v.text}
                    {inRoutine.includes(p.slug) && <span className="text-stone-500"> Repris dans votre routine.</span>}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {locked && clashes.length > 0 && (
        <p className="mt-3 flex items-center gap-2 rounded-2xl bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-amber-200">
          <Lock className="h-4 w-4 shrink-0" />
          {clashes.length === 1 ? "Une association à surveiller repérée" : `${clashes.length} associations à surveiller repérées`} dans vos produits.
        </p>
      )}
      {!locked && clashes.length > 0 && (
        <div className="mt-3 space-y-2">
          {clashes.map((c) => (
            <div key={c.a.slug + c.b.slug} className={`rounded-2xl p-3 text-sm ring-1 ${c.level === "eviter" ? "bg-rose-50 text-rose-900 ring-rose-200" : "bg-amber-50 text-amber-900 ring-amber-200"}`}>
              <strong>{c.a.name}</strong> et <strong>{c.b.name}</strong> : {c.title.charAt(0).toLowerCase() + c.title.slice(1)}.
              {c.tip && <span className="mt-1 block opacity-80">{c.tip}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
