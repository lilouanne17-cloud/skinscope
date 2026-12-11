export type PlanId = "gratuit" | "premium";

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
    tagline: "Pour connaître sa peau",
    features: ["Diagnostic de peau complet", "Le premier produit de votre routine", "Fiches produits et dictionnaire d'ingrédients", "2 scans photo offerts"],
  },
  {
    id: "premium",
    name: "Premium",
    monthly: 4.99,
    yearly: 39.99,
    tagline: "Votre routine sur mesure, dans votre budget",
    features: [
      "Votre routine peau complète, matin et soir",
      "Votre routine cheveux : shampooing, soins, gestes",
      "Dans votre budget, au produit près",
      "Des produits qui vont bien ensemble, sans actifs qui se contredisent",
      "Les ingrédients à éviter pour votre peau (parfum, grossesse…)",
      "Une alternative moins chère pour chaque produit",
      "Scans photo illimités",
    ],
  },
];

/** Les trois offres affichées : Découverte, Premium au mois, Premium à l'année. */
export const OFFERS: { plan: PlanId; cycle: "mensuel" | "annuel"; name: string }[] = [
  { plan: "gratuit", cycle: "mensuel", name: "Découverte" },
  { plan: "premium", cycle: "mensuel", name: "Premium mensuel" },
  { plan: "premium", cycle: "annuel", name: "Premium annuel" },
];

/** Nombre de scans photo offerts avant de proposer un abonnement. */
export const FREE_SCANS = 2;

export const PLAN_BY_ID = Object.fromEntries(PLANS.map((p) => [p.id, p])) as Record<PlanId, Plan>;
