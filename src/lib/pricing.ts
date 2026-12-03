import type { Category, Product } from "./types";

/** Quantité moyenne par application (ml) et applications par mois. */
export const USAGE: Record<Category, { ml: number; perMonth: number; label: string }> = {
  demaquillant: { ml: 2, perMonth: 30, label: "1×/jour" },
  nettoyant: { ml: 1.5, perMonth: 60, label: "2×/jour" },
  tonique: { ml: 1, perMonth: 30, label: "1×/jour" },
  exfoliant: { ml: 1, perMonth: 12, label: "3×/semaine" },
  serum: { ml: 0.3, perMonth: 30, label: "1×/jour" },
  "contour-yeux": { ml: 0.1, perMonth: 60, label: "2×/jour" },
  hydratant: { ml: 0.5, perMonth: 60, label: "2×/jour" },
  spf: { ml: 1.2, perMonth: 30, label: "1×/jour (visage)" },
  masque: { ml: 3, perMonth: 4, label: "1×/semaine" },
};

export const pricePer100ml = (p: Product) => (p.price / p.volume) * 100;

export function monthlyCost(p: Product): number {
  const u = USAGE[p.category];
  const mlPerMonth = u.ml * u.perMonth;
  return (p.price / p.volume) * mlPerMonth;
}

export function durationMonths(p: Product): number {
  const u = USAGE[p.category];
  return p.volume / (u.ml * u.perMonth);
}

export const eur = (n: number) =>
  n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 2 });
