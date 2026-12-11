import { PRODUCTS } from "@/data/products";
import { analyzeProduct } from "./analyze";
import { matchScore } from "./match";
import { monthlyCost } from "./pricing";
import type { Product, Profile } from "./types";

export type StepId = "demaquillant" | "nettoyant" | "serum-matin" | "spf" | "serum-soir" | "exfoliant" | "contour-yeux" | "hydratant";

export interface StepDef {
  id: StepId;
  label: string;
  moment: string;
  filter: (p: Product) => boolean;
}

export const STEPS: StepDef[] = [
  { id: "demaquillant", label: "Démaquillant", moment: "Soir", filter: (p) => p.category === "demaquillant" },
  { id: "nettoyant", label: "Nettoyant", moment: "Matin & soir", filter: (p) => p.category === "nettoyant" },
  { id: "serum-matin", label: "Sérum du matin", moment: "Matin", filter: (p) => p.category === "serum" && p.when !== "soir" },
  { id: "serum-soir", label: "Sérum / traitement du soir", moment: "Soir", filter: (p) => p.category === "serum" && p.when === "soir" },
  { id: "exfoliant", label: "Exfoliant", moment: "Soir, 2–3×/sem.", filter: (p) => p.category === "exfoliant" || (p.category === "tonique" && p.when !== "matin") },
  { id: "contour-yeux", label: "Contour des yeux", moment: "Matin & soir", filter: (p) => p.category === "contour-yeux" },
  { id: "hydratant", label: "Hydratant", moment: "Matin & soir", filter: (p) => p.category === "hydratant" },
  { id: "spf", label: "Protection solaire", moment: "Matin", filter: (p) => p.category === "spf" },
];

export const ESSENTIAL_STEPS: StepId[] = ["nettoyant", "serum-matin", "hydratant", "spf"];

export type BudgetMode = "achat" | "mensuel";

export interface RoutinePick {
  step: StepDef;
  product: Product;
  score: number;
  cost: number;
}

export type RoutineResult =
  | { ok: true; picks: RoutinePick[]; totalPrice: number; totalMonthly: number; avgScore: number; cheapest: number }
  | { ok: false; minBudget: number; missingSteps: string[] };

const UNIT = 10; // résolution du budget : 0,10 €

/**
 * Sélectionne un produit par étape en maximisant la pertinence totale pour le
 * profil, sous contrainte de budget (sac à dos à choix multiples, programmation dynamique).
 */
export function buildRoutine(profile: Profile, stepIds: StepId[], budget: number, mode: BudgetMode, keep: string[] = []): RoutineResult {
  const steps = STEPS.filter((s) => stepIds.includes(s.id));
  const costOf = (p: Product) => (mode === "achat" ? p.price : monthlyCost(p));

  const pools = steps.map((step) =>
    PRODUCTS.filter(step.filter)
      .filter((p) => {
        const a = analyzeProduct(p);
        if (profile.pregnant && a.pregnancy === "eviter") return false;
        if (profile.noFragrance && a.flags.parfum?.length) return false;
        if (profile.skinType && a.compat[profile.skinType] < 55) return false;
        return true;
      })
      .map((p) => ({ p, score: matchScore(p, profile), cost: costOf(p), units: Math.ceil(costOf(p) * UNIT) })),
  )
    // Produits que la personne a déjà : s'ils conviennent pour ce geste, on les garde.
    .map((pool) => {
      const owned = pool.filter((c) => keep.includes(c.p.slug));
      return owned.length ? owned : pool;
    });

  const missingSteps = steps.filter((_, i) => pools[i].length === 0).map((s) => s.label);
  if (missingSteps.length) return { ok: false, minBudget: 0, missingSteps };

  const cheapest = pools.reduce((sum, pool) => sum + Math.min(...pool.map((c) => c.cost)), 0);
  const B = Math.floor(budget * UNIT);
  if (cheapest * UNIT > B + 1e-9) return { ok: false, minBudget: cheapest, missingSteps: [] };

  // dp[b] = meilleur score total avec un coût ≤ b ; choice[k][b] = indice choisi à l'étape k
  let dp = new Float64Array(B + 1).fill(0);
  const choice: Int16Array[] = [];
  for (let k = 0; k < pools.length; k++) {
    const next = new Float64Array(B + 1).fill(-Infinity);
    const ch = new Int16Array(B + 1).fill(-1);
    pools[k].forEach((c, idx) => {
      for (let b = c.units; b <= B; b++) {
        const prev = dp[b - c.units];
        if (prev === -Infinity) continue;
        // léger bonus aux produits moins chers à score égal
        const v = prev + c.score - c.cost * 0.001;
        if (v > next[b]) {
          next[b] = v;
          ch[b] = idx;
        }
      }
    });
    dp = next;
    choice.push(ch);
  }

  let b = B;
  const picks: RoutinePick[] = [];
  for (let k = pools.length - 1; k >= 0; k--) {
    const idx = choice[k][b];
    const c = pools[k][idx];
    picks.unshift({ step: steps[k], product: c.p, score: c.score, cost: c.cost });
    b -= c.units;
  }

  return {
    ok: true,
    picks,
    totalPrice: picks.reduce((s, p) => s + p.product.price, 0),
    totalMonthly: picks.reduce((s, p) => s + monthlyCost(p.product), 0),
    avgScore: Math.round(picks.reduce((s, p) => s + p.score, 0) / picks.length),
    cheapest,
  };
}
