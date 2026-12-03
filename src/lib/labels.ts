import type { Category, Concern, Flag, Pregnancy, Rating, SkinType } from "./types";

export const SKIN_TYPES: Record<SkinType, string> = {
  normale: "Normale",
  seche: "Sèche",
  grasse: "Grasse",
  mixte: "Mixte",
  sensible: "Sensible",
};

export const CONCERNS: Record<Concern, string> = {
  acne: "Imperfections / acné",
  rides: "Rides & fermeté",
  taches: "Taches pigmentaires",
  rougeurs: "Rougeurs & irritations",
  deshydratation: "Déshydratation",
  pores: "Pores dilatés",
  eclat: "Teint terne",
};

export const CATEGORIES: Record<Category, string> = {
  demaquillant: "Démaquillant",
  nettoyant: "Nettoyant",
  tonique: "Tonique / lotion",
  exfoliant: "Exfoliant",
  serum: "Sérum",
  "contour-yeux": "Contour des yeux",
  hydratant: "Hydratant",
  spf: "Protection solaire",
  masque: "Masque",
};

export const CATEGORY_ICON: Record<Category, string> = {
  demaquillant: "🫧",
  nettoyant: "🧼",
  tonique: "💧",
  exfoliant: "✨",
  serum: "🧪",
  "contour-yeux": "👁️",
  hydratant: "🧴",
  spf: "☀️",
  masque: "🎭",
};

export const FLAGS: Record<Flag, string> = {
  parfum: "Parfum",
  allergene: "Allergène déclaré",
  "alcool-sec": "Alcool asséchant",
  "huile-essentielle": "Huile essentielle",
  silicone: "Silicone",
  paraben: "Paraben",
  sulfate: "Sulfate",
  peg: "PEG",
  "filtre-controverse": "Filtre UV controversé",
};

export const RATINGS: Record<Rating, { label: string; cls: string; dot: string }> = {
  excellent: { label: "Excellent", cls: "bg-emerald-100 text-emerald-800", dot: "bg-emerald-500" },
  bon: { label: "Bon", cls: "bg-lime-100 text-lime-800", dot: "bg-lime-500" },
  neutre: { label: "Neutre", cls: "bg-stone-100 text-stone-700", dot: "bg-stone-400" },
  attention: { label: "Attention", cls: "bg-amber-100 text-amber-800", dot: "bg-amber-500" },
  eviter: { label: "À éviter", cls: "bg-rose-100 text-rose-800", dot: "bg-rose-500" },
};

export const PREGNANCY: Record<Pregnancy, string> = {
  ok: "Compatible grossesse",
  prudence: "Avis médical conseillé (grossesse)",
  eviter: "Déconseillé pendant la grossesse",
};
