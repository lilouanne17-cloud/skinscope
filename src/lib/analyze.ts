import { INGREDIENTS } from "@/data/ingredients";
import type { Concern, Flag, Ingredient, Pregnancy, Product, SkinType } from "./types";

export function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[*†°]/g, "")
    .replace(/\s*\/\s*/g, "/")
    .replace(/\s+/g, " ")
    .replace(/\.$/, "")
    .trim();
}

const INDEX = new Map<string, Ingredient>();
for (const i of INGREDIENTS) {
  for (const key of [i.inci, i.name, ...i.aliases]) INDEX.set(norm(key), i);
}

/** Découpe une liste INCI en respectant les parenthèses. */
export function splitInci(raw: string): string[] {
  const cleaned = raw
    .replace(/^\s*(ingredients|ingrédients|composition|inci)\s*:?/i, "")
    .replace(/\[\s*\+\/-.*$/s, "") // « may contain » des maquillages
    .replace(/[\n;•]+/g, ",");
  const out: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of cleaned) {
    if (ch === "(" || ch === "[") depth++;
    if (ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.map((s) => s.replace(/\.$/, "").trim()).filter(Boolean);
}

export function findIngredient(token: string): Ingredient | undefined {
  const n = norm(token);
  const direct = INDEX.get(n);
  if (direct) return direct;
  const noParen = norm(n.replace(/\([^)]*\)/g, " "));
  if (INDEX.has(noParen)) return INDEX.get(noParen);
  for (const part of n.split("/")) {
    const hit = INDEX.get(part.trim());
    if (hit) return hit;
  }
  return undefined;
}

const KEYS = [...INDEX.keys()];

function levenshtein(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      rowMin = Math.min(rowMin, cur[j]);
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

/** Correspondance approximative, pour les listes lues sur photo (fautes de lecture). */
export function findIngredientFuzzy(token: string): Ingredient | undefined {
  const n = norm(token.replace(/\([^)]*\)/g, " "));
  if (n.length < 5) return undefined;
  const max = Math.min(3, Math.floor(n.length * 0.2));
  let best: { key: string; d: number } | null = null;
  for (const key of KEYS) {
    const d = levenshtein(n, key, max);
    if (d <= max && (!best || d < best.d)) best = { key, d };
  }
  return best ? INDEX.get(best.key) : undefined;
}

export interface AnalyzedItem {
  raw: string;
  position: number;
  weight: number;
  ingredient?: Ingredient;
  /** Reconnu par approximation (faute de frappe ou de lecture) */
  corrected?: boolean;
}

export interface Analysis {
  items: AnalyzedItem[];
  score: number;
  label: string;
  recognized: number;
  flags: Partial<Record<Flag, AnalyzedItem[]>>;
  highlights: AnalyzedItem[];
  concerns: Concern[];
  compat: Record<SkinType, number>;
  pregnancy: Pregnancy;
  comedogenic: AnalyzedItem[];
  keyActives: string[];
}

const RATING_DELTA = { excellent: 6, bon: 3, neutre: 0, attention: -12, eviter: -22 } as const;
const SKIN_TYPES: SkinType[] = ["normale", "seche", "grasse", "mixte", "sensible"];

/** Les premiers ingrédients sont les plus concentrés : ils pèsent davantage. */
function positionWeight(i: number): number {
  if (i < 5) return 1;
  if (i < 10) return 0.75;
  if (i < 15) return 0.55;
  return 0.4;
}

export function scoreLabel(score: number): string {
  if (score >= 80) return "Excellent";
  if (score >= 65) return "Bon";
  if (score >= 50) return "Moyen";
  return "Médiocre";
}

export function analyzeInci(raw: string): Analysis {
  const items: AnalyzedItem[] = splitInci(raw).map((t, i) => {
    const exact = findIngredient(t);
    const fuzzy = exact ? undefined : findIngredientFuzzy(t);
    return { raw: t, position: i + 1, weight: positionWeight(i), ingredient: exact ?? fuzzy, corrected: !!fuzzy };
  });

  let bonus = 0;
  let malus = 0;
  const flags: Analysis["flags"] = {};
  const concerns = new Set<Concern>();
  const compat = Object.fromEntries(SKIN_TYPES.map((t) => [t, 100])) as Record<SkinType, number>;
  let pregnancy: Pregnancy = "ok";
  const seen = new Set<string>();

  for (const it of items) {
    const ing = it.ingredient;
    if (!ing || seen.has(ing.slug)) continue;
    seen.add(ing.slug);
    const delta = RATING_DELTA[ing.rating];
    // Les ingrédients problématiques (allergènes…) restent pénalisants même à faible dose.
    if (delta > 0) bonus += delta * it.weight;
    else malus += -delta * Math.max(it.weight, 0.8);

    for (const f of ing.flags) (flags[f] ??= []).push(it);
    if (ing.rating === "excellent" || ing.rating === "bon") ing.benefits.forEach((b) => concerns.add(b));

    for (const t of SKIN_TYPES) {
      if (ing.avoidFor.includes(t)) compat[t] -= 14 * it.weight;
    }
    if (ing.comedogenic >= 3) {
      compat.grasse -= ing.comedogenic * 4 * it.weight;
      compat.mixte -= ing.comedogenic * 2.5 * it.weight;
    }
    if (ing.irritancy >= 3) compat.sensible -= 8 * it.weight;
    if (ing.pregnancy === "eviter") pregnancy = "eviter";
    else if (ing.pregnancy === "prudence" && pregnancy === "ok") pregnancy = "prudence";
  }

  // Base 66 pour une formule neutre ; bonus à rendements décroissants (max +30)
  // pour qu'une longue liste d'actifs ne masque pas les défauts.
  const score = Math.round(Math.max(5, Math.min(100, 66 + 30 * (1 - Math.exp(-bonus / 15)) - malus)));
  for (const t of SKIN_TYPES) compat[t] = Math.round(Math.max(0, Math.min(100, compat[t])));

  const highlights = items.filter(
    (it, idx, arr) =>
      it.ingredient &&
      it.ingredient.active &&
      (it.ingredient.rating === "excellent" || it.ingredient.rating === "bon") &&
      arr.findIndex((o) => o.ingredient?.slug === it.ingredient!.slug) === idx,
  );

  return {
    items,
    score,
    label: scoreLabel(score),
    recognized: items.filter((i) => i.ingredient).length,
    flags,
    highlights,
    concerns: [...concerns],
    compat,
    pregnancy,
    comedogenic: items.filter((i) => (i.ingredient?.comedogenic ?? 0) >= 3),
    keyActives: [...new Set(highlights.map((h) => h.ingredient!.slug))],
  };
}

const CACHE = new Map<string, Analysis>();
export function analyzeProduct(p: Product): Analysis {
  let a = CACHE.get(p.slug);
  if (!a) {
    a = analyzeInci(p.inci);
    CACHE.set(p.slug, a);
  }
  return a;
}

export function hasFlag(a: Analysis, f: Flag): boolean {
  return (a.flags[f]?.length ?? 0) > 0;
}
