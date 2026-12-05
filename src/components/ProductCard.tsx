import Link from "next/link";
import { analyzeProduct } from "@/lib/analyze";
import { CATEGORIES } from "@/lib/labels";
import { eur, pricePer100ml } from "@/lib/pricing";
import type { Product } from "@/lib/types";
import { ProductThumb, scoreColor } from "./ui";

/** Carte produit : grande photo, marque, nom, prix et note. */
export function ProductCard({ product: p, match }: { product: Product; match?: number | null }) {
  const a = analyzeProduct(p);
  const c = scoreColor(a.score);
  return (
    <Link href={`/produits/${p.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden border-b border-stone-100">
        <ProductThumb category={p.category} brand={p.brand} image={p.image} sizes="(min-width: 1024px) 280px, 45vw" className="h-full w-full rounded-none! transition duration-500 group-hover:scale-[1.03]" />
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-xs font-semibold shadow-sm">
          <span className={`h-2 w-2 rounded-full ${c.bg}`} />
          {a.score}
          <span className="font-normal text-stone-500">/100</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <div className="text-[11px] uppercase tracking-wide text-stone-500">{p.brand}</div>
        <div className="mt-0.5 line-clamp-2 text-sm font-medium leading-snug sm:text-[15px]">{p.name}</div>
        <div className="mt-1 text-xs text-stone-500">{CATEGORIES[p.category]} · {p.volume} ml</div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <div className="font-semibold">{eur(p.price)}</div>
            <div className="text-[11px] text-stone-500">{eur(pricePer100ml(p))} / 100 ml</div>
          </div>
          {match != null && <span className="rounded-full bg-blush-50 px-2 py-0.5 text-[11px] font-medium text-blush-700">{match}% pour vous</span>}
        </div>
      </div>
    </Link>
  );
}
