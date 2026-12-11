import type { Cycle } from "@/components/PlanPicker";

/**
 * Offres du moment. Pour lancer une offre, ajouter une ligne ici : le bandeau, les prix barrés
 * et la réduction au paiement (coupon Stripe créé automatiquement) suivent tout seuls,
 * et tout disparaît après la date de fin.
 */
export interface Promo {
  /** Identifiant unique, sert aussi de nom au coupon Stripe. Ne pas réutiliser. */
  id: string;
  /** Nom affiché, ex. « Offre de fin d'année ». */
  name: string;
  /** Prix mensuel pendant l'offre (le prix normal est barré). */
  monthly?: number;
  /** Prix annuel pendant l'offre. */
  yearly?: number;
  /** Début et fin (heure de Paris). */
  start: string;
  end: string;
  /** Combien de temps la personne garde le prix réduit : un nombre de mois, ou « toujours » tant qu'elle reste abonnée. */
  keep: number | "toujours";
}

export const PROMOS: Promo[] = [
  { id: "fin-annee-2026", name: "Offre exceptionnelle", monthly: 3.99, start: "2026-12-01T00:00:00+01:00", end: "2026-12-31T23:59:59+01:00", keep: "toujours" },
];

export function activePromo(now = new Date()): Promo | null {
  return PROMOS.find((p) => new Date(p.start) <= now && now <= new Date(p.end)) ?? null;
}

/** Prix réduit pour un cycle, ou null si l'offre ne le concerne pas. */
export function promoPrice(promo: Promo | null, cycle: Cycle): number | null {
  if (!promo) return null;
  return (cycle === "annuel" ? promo.yearly : promo.monthly) ?? null;
}

export function promoEnd(promo: Promo): string {
  return new Date(promo.end).toLocaleDateString("fr-FR", { day: "numeric", month: "long", timeZone: "Europe/Paris" });
}

export function promoKeep(promo: Promo): string {
  if (promo.keep === "toujours") return "tant que vous restez abonnée";
  return promo.keep === 1 ? "le premier mois" : `les ${promo.keep} premiers mois`;
}
