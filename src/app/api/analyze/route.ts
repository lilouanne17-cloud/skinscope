import { NextResponse } from "next/server";
import { analyzeInci } from "@/lib/analyze";
import { alternativesForInci } from "@/lib/match";

/** POST /api/analyze  { "inci": "Aqua, Glycerin, ..." } */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const inci = typeof body?.inci === "string" ? body.inci : "";
  if (!inci.trim()) return NextResponse.json({ error: "Champ 'inci' requis" }, { status: 400 });
  const a = analyzeInci(inci);
  return NextResponse.json({
    score: a.score,
    label: a.label,
    recognized: a.recognized,
    total: a.items.length,
    compat: a.compat,
    pregnancy: a.pregnancy,
    concerns: a.concerns,
    flags: Object.fromEntries(Object.entries(a.flags).map(([k, v]) => [k, v!.map((i) => i.ingredient!.inci)])),
    ingredients: a.items.map((i) => ({
      position: i.position,
      raw: i.raw,
      slug: i.ingredient?.slug ?? null,
      rating: i.ingredient?.rating ?? null,
      functions: i.ingredient?.functions ?? [],
    })),
    similarProducts: alternativesForInci(inci).map((x) => ({ slug: x.product.slug, name: x.product.name, price: x.product.price, similarity: +x.similarity.toFixed(2) })),
  });
}
