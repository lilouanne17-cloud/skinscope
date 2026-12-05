import Link from "next/link";
import { analyzeProduct, hasFlag } from "@/lib/analyze";
import { CATEGORIES } from "@/lib/labels";
import { eur, pricePer100ml } from "@/lib/pricing";
import type { Product } from "@/lib/types";
import { ProductThumb, ScoreBadge } from "./ui";

export function ProductCard({ product: p, match }: { product: Product; match?: number | null }) {
  const a = analyzeProduct(p);
  return (
    <Link href={`/produits/${p.slug}`} className="card group flex flex-col p-4 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex gap-3">
        <ProductThumb category={p.category} brand={p.brand} image={p.image} className="h-16 w-16 shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="text-xs uppercase tracking-wide text-stone-500">{p.brand}</div>
          <div className="font-medium leading-snug group-hover:underline">{p.name}</div>
          <div className="mt-0.5 text-xs text-stone-500">{CATEGORIES[p.category]} · {p.volume} ml</div>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1">
        {a.highlights.slice(0, 3).map((h) => (
          <span key={h.ingredient!.slug} className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] text-emerald-800">
            {h.ingredient!.name.split(" (")[0]}
          </span>
        ))}
        {hasFlag(a, "parfum") && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] text-amber-800">Parfumé</span>}
      </div>
      <div className="mt-auto flex items-end justify-between pt-4">
        <div>
          <div className="text-lg font-semibold">{eur(p.price)}</div>
          <div className="text-xs text-stone-500">{eur(pricePer100ml(p))} / 100 ml</div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <ScoreBadge score={a.score} />
          {match != null && <span className="text-[11px] font-medium text-blush-700">{match}% pour vous</span>}
        </div>
      </div>
    </Link>
  );
}
