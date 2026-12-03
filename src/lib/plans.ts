export type PlanId = "gratuit" | "premium" | "pro";

export interface Plan {
  id: PlanId;
  name: string;
  monthly: number;
  /** Prix annuel total (null = pas d'option annuelle) */
  yearly: number | null;
  tagline: string;
  features: string[];
}

export const PLANS: Plan[] = [
  {
    id: "gratuit",
    name: "Découverte",
    monthly: 0,
    yearly: null,
    tagline: "Pour explorer et comprendre ses produits",
    features: ["Annuaire et fiches produits", "Dictionnaire d'ingrédients", "2 scans photo offerts", "Analyse d'une liste collée", "1 routine sauvegardée"],
  },
  {
    id: "premium",
    name: "Premium",
    monthly: 4.99,
    yearly: 39.99,
    tagline: "Votre routine sur-mesure, dans votre budget",
    features: [
      "Routine personnalisée complète (matin & soir)",
      "Scans photo illimités",
      "Analyses de composition illimitées",
      "Alertes ingrédients selon votre peau (parfum, grossesse…)",
      "Alternatives moins chères pour chaque produit",
      "Suivi de budget mensuel et alertes baisse de prix",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 29,
    yearly: 290,
    tagline: "Pour esthéticiennes, pharmacies et créateurs",
    features: ["Tout Premium, scans illimités", "Fiches clientes et routines partagées", "API d'analyse de composition", "Export PDF à votre nom"],
  },
];

/** Nombre de scans photo offerts avant de proposer un abonnement. */
export const FREE_SCANS = 2;

export const PLAN_BY_ID = Object.fromEntries(PLANS.map((p) => [p.id, p])) as Record<PlanId, Plan>;
