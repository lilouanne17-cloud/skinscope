import { NextResponse, type NextRequest } from "next/server";
import { PRODUCTS } from "@/data/products";
import { analyzeProduct } from "@/lib/analyze";
import { monthlyCost, pricePer100ml } from "@/lib/pricing";
import type { SkinType } from "@/lib/types";

/**
 * GET /api/products?category=serum&maxPrice=20&skin=grasse&concern=acne&sansParfum=1
 */
export function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const maxPrice = sp.get("maxPrice") ? Number(sp.get("maxPrice")) : Infinity;
  const minPrice = sp.get("minPrice") ? Number(sp.get("minPrice")) : 0;
  const category = sp.get("category");
  const skin = sp.get("skin") as SkinType | null;
  const concern = sp.get("concern");
  const noFragrance = sp.get("sansParfum") === "1";

  const data = PRODUCTS.filter((p) => p.price >= minPrice && p.price <= maxPrice && (!category || p.category === category))
    .map((p) => ({ p, a: analyzeProduct(p) }))
    .filter(({ a }) => (!skin || a.compat[skin] >= 60) && (!concern || a.concerns.includes(concern as never)) && (!noFragrance || !a.flags.parfum))
    .map(({ p, a }) => ({
      slug: p.slug,
      name: p.name,
      brand: p.brand,
      category: p.category,
      price: p.price,
      volume: p.volume,
      pricePer100ml: +pricePer100ml(p).toFixed(2),
      monthlyCost: +monthlyCost(p).toFixed(2),
      score: a.score,
      compat: a.compat,
      keyActives: a.keyActives,
      flags: Object.keys(a.flags),
    }));
  return NextResponse.json({ count: data.length, data });
}
