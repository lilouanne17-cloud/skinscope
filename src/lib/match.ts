import { PRODUCTS } from "@/data/products";
import { analyzeInci, analyzeProduct, type Analysis } from "./analyze";
import { pricePer100ml } from "./pricing";
import type { Category, Product, Profile } from "./types";

/** Score de pertinence 0–100 d'un produit pour un profil peau. */
export function matchScore(p: Product, profile: Profile): number {
  const a = analyzeProduct(p);
  return matchAnalysis(a, profile, p.skinTypes.includes(profile.skinType ?? "normale"));
}

export function matchAnalysis(a: Analysis, profile: Profile, declaredForType = true): number {
  let s = a.score * 0.45;
  if (profile.skinType) {
    s += a.compat[profile.skinType] * 0.3;
    if (!declaredForType) s -= 6;
  } else s += 30;
  if (profile.concerns.length) {
    const covered = profile.concerns.filter((c) => a.concerns.includes(c)).length;
    s += (covered / profile.concerns.length) * 25;
  } else s += 15;
  if (profile.pregnant && a.pregnancy === "eviter") s -= 40;
  if (profile.pregnant && a.pregnancy === "prudence") s -= 10;
  if (profile.noFragrance && a.flags.parfum?.length) s -= 30;
  return Math.round(Math.max(0, Math.min(100, s)));
}

/** Similarité de composition fondée sur les actifs clés (Jaccard pondéré). */
export function similarity(a: Analysis, b: Analysis): number {
  const A = new Set(a.keyActives);
  const B = new Set(b.keyActives);
  if (!A.size || !B.size) return 0;
  const inter = [...A].filter((x) => B.has(x)).length;
  const union = new Set([...A, ...B]).size;
  // On valorise le fait que le produit moins cher couvre les actifs de la référence.
  const coverage = inter / A.size;
  return 0.5 * (inter / union) + 0.5 * coverage;
}

export interface Alternative {
  product: Product;
  similarity: number;
  savingPct: number;
  shared: string[];
}

export function findAlternatives(
  ref: { analysis: Analysis; category?: Category; pricePer100?: number; slug?: string },
  opts: { cheaperOnly?: boolean; limit?: number; minSimilarity?: number } = {},
): Alternative[] {
  const { cheaperOnly = true, limit = 4, minSimilarity = 0.35 } = opts;
  return PRODUCTS.filter((p) => p.slug !== ref.slug && (!ref.category || p.category === ref.category))
    .map((p) => {
      const a = analyzeProduct(p);
      const sim = similarity(ref.analysis, a);
      const pp = pricePer100ml(p);
      return {
        product: p,
        similarity: sim,
        savingPct: ref.pricePer100 ? Math.round((1 - pp / ref.pricePer100) * 100) : 0,
        shared: ref.analysis.keyActives.filter((k) => a.keyActives.includes(k)),
      };
    })
    // Une alternative doit au minimum contenir l'actif principal de la référence
    // (le premier actif notable de la liste INCI, donc le plus concentré).
    .filter((x) => !ref.analysis.keyActives.length || x.shared.includes(ref.analysis.keyActives[0]))
    .filter((x) => x.similarity >= minSimilarity && (!cheaperOnly || x.savingPct > 0))
    .sort((x, y) => y.similarity - x.similarity || y.savingPct - x.savingPct)
    .slice(0, limit);
}

export function alternativesForProduct(p: Product) {
  return findAlternatives({
    analysis: analyzeProduct(p),
    category: p.category,
    pricePer100: pricePer100ml(p),
    slug: p.slug,
  });
}

export function alternativesForInci(inci: string) {
  return findAlternatives({ analysis: analyzeInci(inci) }, { cheaperOnly: false, limit: 6, minSimilarity: 0.3 });
}

export const EMPTY_PROFILE: Profile = { skinType: null, concerns: [], pregnant: false, maxPrice: null };
