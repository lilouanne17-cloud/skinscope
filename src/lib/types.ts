export type Rating = "excellent" | "bon" | "neutre" | "attention" | "eviter";

export type SkinType = "seche" | "grasse" | "mixte" | "normale" | "sensible";

export type Concern =
  | "acne"
  | "rides"
  | "taches"
  | "rougeurs"
  | "deshydratation"
  | "pores"
  | "eclat";

export type Flag =
  | "parfum"
  | "allergene"
  | "alcool-sec"
  | "huile-essentielle"
  | "silicone"
  | "paraben"
  | "sulfate"
  | "peg"
  | "filtre-controverse";

export type Pregnancy = "ok" | "prudence" | "eviter";

export interface Ingredient {
  slug: string;
  inci: string;
  name: string;
  aliases: string[];
  functions: string[];
  rating: Rating;
  /** Échelle de comédogénicité 0–5 */
  comedogenic: number;
  /** Potentiel irritant 0–5 */
  irritancy: number;
  flags: Flag[];
  benefits: Concern[];
  avoidFor: SkinType[];
  pregnancy: Pregnancy;
  /** Actif notable (utilisé pour la recherche d'alternatives) */
  active: boolean;
  description: string;
}

export type Category =
  | "demaquillant"
  | "nettoyant"
  | "tonique"
  | "exfoliant"
  | "serum"
  | "contour-yeux"
  | "hydratant"
  | "spf"
  | "masque";

export interface Product {
  slug: string;
  name: string;
  brand: string;
  category: Category;
  /** Prix en euros */
  price: number;
  /** Contenance en ml */
  volume: number;
  skinTypes: SkinType[];
  /** Moment d'utilisation (pertinent pour les sérums) */
  when: "matin" | "soir" | "both";
  description: string;
  /** Liste INCI brute, telle qu'imprimée sur l'emballage */
  inci: string;
  /** Photo du produit (public/produits) */
  image?: string;
  /** Fiche Open Beauty Facts d'où viennent la photo et la liste INCI */
  source?: string;
}

export interface Profile {
  skinType: SkinType | null;
  concerns: Concern[];
  pregnant: boolean;
  /** Exclure parfums et allergènes parfumants */
  noFragrance?: boolean;
  /** Budget max par produit, en euros */
  maxPrice: number | null;
}
