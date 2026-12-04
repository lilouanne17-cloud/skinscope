"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { INGREDIENTS } from "@/data/ingredients";
import { norm } from "@/lib/analyze";
import { CONCERNS, RATINGS } from "@/lib/labels";
import type { Concern, Rating } from "@/lib/types";
import { RatingPill } from "./ui";

export function IngredientExplorer() {
  const [q, setQ] = useState("");
  const [rating, setRating] = useState<Rating | "">("");
  const [concern, setConcern] = useState<Concern | "">("");
  const [activesOnly, setActivesOnly] = useState(false);

  const list = useMemo(() => {
    const nq = norm(q);
    return INGREDIENTS.filter((i) => {
      if (nq && !norm([i.inci, i.name, ...i.aliases, ...i.functions].join(" ")).includes(nq)) return false;
      if (rating && i.rating !== rating) return false;
      if (concern && !i.benefits.includes(concern)) return false;
      if (activesOnly && !i.active) return false;
      return true;
    }).sort((a, b) => a.name.localeCompare(b.name, "fr"));
  }, [q, rating, concern, activesOnly]);

  return (
    <div className="mt-6 space-y-4">
      <div className="card grid gap-3 p-4 md:grid-cols-4">
        <input className="input md:col-span-2" aria-label="Rechercher un ingrédient" placeholder="Nom INCI, nom courant ou fonction…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input" aria-label="Note" value={rating} onChange={(e) => setRating(e.target.value as Rating)}>
          <option value="">Toutes les notes</option>
          {Object.entries(RATINGS).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
        <select className="input" aria-label="Préoccupation" value={concern} onChange={(e) => setConcern(e.target.value as Concern)}>
          <option value="">Toutes préoccupations</option>
          {Object.entries(CONCERNS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm md:col-span-4">
          <input type="checkbox" checked={activesOnly} onChange={(e) => setActivesOnly(e.target.checked)} className="accent-blush-600" />
          Actifs uniquement
        </label>
      </div>
      <p className="text-sm text-stone-600">{list.length} ingrédients</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((i) => (
          <Link key={i.slug} href={`/ingredients/${i.slug}`} className="card p-4 transition hover:shadow-md">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-medium">{i.name}</div>
                <div className="text-xs text-stone-500">{i.inci}</div>
              </div>
              <RatingPill rating={i.rating} />
            </div>
            <p className="mt-2 line-clamp-2 text-sm text-stone-600">{i.description}</p>
            <div className="mt-2 text-xs text-stone-500">{i.functions.join(" · ")}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
