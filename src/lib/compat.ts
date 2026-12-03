import { Ban, Check, HeartHandshake, TriangleAlert, type LucideIcon } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { analyzeProduct, type Analysis } from "./analyze";
import type { Category, Product } from "./types";

/** Familles d'actifs utilisées pour les règles d'association. */
export type Family = "retinoide" | "aha" | "bha" | "vitc" | "cuivre" | "niacinamide" | "apaisant" | "spf" | "antioxydant" | "azelaique";

const FAMILY_OF: Record<string, Family> = {
  retinol: "retinoide",
  retinal: "retinoide",
  hpr: "retinoide",
  "glycolic-acid": "aha",
  "lactic-acid": "aha",
  "mandelic-acid": "aha",
  "salicylic-acid": "bha",
  "ascorbic-acid": "vitc",
  "copper-tripeptide-1": "cuivre",
  niacinamide: "niacinamide",
  ceramides: "apaisant",
  panthenol: "apaisant",
  "sodium-hyaluronate": "apaisant",
  centella: "apaisant",
  madecassoside: "apaisant",
  squalane: "apaisant",
  "zinc-oxide": "spf",
  "titanium-dioxide": "spf",
  "tinosorb-s": "spf",
  "uvinul-a-plus": "spf",
  "ethylhexyl-triazone": "spf",
  avobenzone: "spf",
  tocopherol: "antioxydant",
  "ferulic-acid": "antioxydant",
  "green-tea": "antioxydant",
  "azelaic-acid": "azelaique",
};

export const FAMILY_LABEL: Record<Family, string> = {
  retinoide: "Rétinoïde",
  aha: "Acide exfoliant (AHA)",
  bha: "Acide salicylique (BHA)",
  vitc: "Vitamine C pure",
  cuivre: "Peptides de cuivre",
  niacinamide: "Niacinamide",
  apaisant: "Hydratant / réparateur",
  spf: "Filtres solaires",
  antioxydant: "Antioxydant",
  azelaique: "Acide azélaïque",
};

export type Level = "ideal" | "ok" | "precaution" | "eviter";

export const LEVELS: Record<Level, { label: string; short: string; icon: LucideIcon; cls: string; bg: string }> = {
  ideal: { label: "Duo gagnant", short: "Idéal ensemble", icon: HeartHandshake, cls: "text-emerald-800", bg: "bg-emerald-500" },
  ok: { label: "Compatible", short: "Compatible", icon: Check, cls: "text-emerald-700", bg: "bg-emerald-400" },
  precaution: { label: "Compatible en alternant", short: "À alterner", icon: TriangleAlert, cls: "text-amber-800", bg: "bg-amber-400" },
  eviter: { label: "À ne pas associer", short: "À éviter", icon: Ban, cls: "text-rose-800", bg: "bg-rose-500" },
};

const RANK: Record<Level, number> = { eviter: 3, precaution: 2, ideal: 1, ok: 0 };

export interface Reason {
  level: Level;
  title: string;
  detail: string;
  tip?: string;
}

export interface Side {
  analysis: Analysis;
  /** Produit rincé (nettoyant, masque) : contact court, interactions atténuées */
  rinseOff?: boolean;
}

const RINSE_OFF: Category[] = ["nettoyant", "demaquillant", "masque"];

export function familiesOf(a: Analysis): Set<Family> {
  const s = new Set<Family>();
  for (const it of a.items) {
    const f = it.ingredient && FAMILY_OF[it.ingredient.slug];
    if (!f) continue;
    // Les filtres et apaisants ne comptent que s'ils sont assez concentrés (début de liste)
    if ((f === "apaisant" || f === "antioxydant") && it.position > 12) continue;
    s.add(f);
  }
  return s;
}

type Rule = { a: Family; b: Family; level: Level; title: string; detail: string; tip?: string; same?: boolean };

const RULES: Rule[] = [
  {
    a: "retinoide", b: "retinoide", level: "eviter", same: true,
    title: "Deux rétinoïdes",
    detail: "Cumuler deux produits au rétinol ou rétinal n'apporte rien de plus et multiplie le risque d'irritation.",
    tip: "Gardez un seul rétinoïde dans votre routine.",
  },
  {
    a: "retinoide", b: "aha", level: "eviter",
    title: "Rétinoïde + acide exfoliant (AHA)",
    detail: "Deux actifs qui accélèrent le renouvellement cellulaire : ensemble, ils fragilisent la barrière (rougeurs, desquamation).",
    tip: "Alternez : acide un soir, rétinoïde le soir suivant.",
  },
  {
    a: "retinoide", b: "bha", level: "eviter",
    title: "Rétinoïde + acide salicylique",
    detail: "Le BHA et le rétinoïde assèchent et irritent davantage lorsqu'ils sont appliqués ensemble.",
    tip: "Utilisez-les des soirs différents.",
  },
  {
    a: "retinoide", b: "vitc", level: "precaution",
    title: "Rétinoïde + vitamine C pure",
    detail: "Pas dangereux, mais l'acidité de la vitamine C augmente l'irritation et peut réduire l'efficacité du rétinoïde.",
    tip: "Vitamine C le matin, rétinoïde le soir : le duo anti-âge parfait.",
  },
  {
    a: "aha", b: "aha", level: "precaution", same: true,
    title: "Deux exfoliants AHA",
    detail: "Risque de sur-exfoliation : peau qui pique, brille et devient réactive.",
    tip: "Un seul exfoliant par soir, 2 à 3 fois par semaine.",
  },
  {
    a: "aha", b: "bha", level: "precaution",
    title: "AHA + BHA",
    detail: "Utiles tous les deux, mais leur combinaison peut sur-exfolier les peaux sensibles ou sèches.",
    tip: "Alternez les soirs, ou réservez le BHA aux zones grasses.",
  },
  {
    a: "bha", b: "bha", level: "precaution", same: true,
    title: "Deux produits au BHA",
    detail: "Doublon d'acide salicylique : risque de dessèchement.",
    tip: "Gardez-en un seul en produit sans rinçage.",
  },
  {
    a: "vitc", b: "aha", level: "precaution",
    title: "Vitamine C pure + AHA",
    detail: "Deux formules très acides : appliquées ensemble, elles peuvent picoter et irriter.",
    tip: "Vitamine C le matin, acide exfoliant le soir.",
  },
  {
    a: "vitc", b: "bha", level: "precaution",
    title: "Vitamine C pure + BHA",
    detail: "Le cumul d'acidité peut irriter.",
    tip: "Vitamine C le matin, BHA le soir.",
  },
  {
    a: "cuivre", b: "vitc", level: "eviter",
    title: "Peptides de cuivre + vitamine C pure",
    detail: "Le cuivre oxyde la vitamine C : les deux actifs perdent leur efficacité.",
    tip: "Vitamine C le matin, peptides de cuivre le soir.",
  },
  {
    a: "cuivre", b: "aha", level: "precaution",
    title: "Peptides de cuivre + acides",
    detail: "Le pH bas des acides peut dégrader les peptides de cuivre.",
    tip: "Ne les appliquez pas au même moment.",
  },
  {
    a: "cuivre", b: "retinoide", level: "precaution",
    title: "Peptides de cuivre + rétinoïde",
    detail: "Association possible mais irritante pour certaines peaux.",
    tip: "Commencez par les alterner un soir sur deux.",
  },
  // Associations bénéfiques
  {
    a: "retinoide", b: "apaisant", level: "ideal",
    title: "Rétinoïde + soin réparateur",
    detail: "Céramides, panthénol ou acide hyaluronique compensent la sécheresse du rétinoïde.",
    tip: "Appliquez le rétinoïde, puis le soin réparateur par-dessus.",
  },
  {
    a: "retinoide", b: "niacinamide", level: "ideal",
    title: "Rétinoïde + niacinamide",
    detail: "La niacinamide renforce la barrière et limite les irritations du rétinoïde.",
  },
  {
    a: "vitc", b: "spf", level: "ideal",
    title: "Vitamine C + protection solaire",
    detail: "La vitamine C renforce la protection contre les dommages du soleil et de la pollution.",
    tip: "Vitamine C, puis crème solaire, chaque matin.",
  },
  {
    a: "vitc", b: "antioxydant", level: "ideal",
    title: "Vitamine C + antioxydants",
    detail: "Vitamine E et acide férulique stabilisent et potentialisent la vitamine C.",
  },
  {
    a: "vitc", b: "niacinamide", level: "ok",
    title: "Vitamine C + niacinamide",
    detail: "Contrairement à une idée reçue, elles sont compatibles avec les formules actuelles.",
    tip: "Si vous rougissez, espacez-les de quelques minutes.",
  },
  {
    a: "aha", b: "apaisant", level: "ideal",
    title: "Exfoliant + soin réparateur",
    detail: "Un soin hydratant après l'acide limite les tiraillements.",
  },
  {
    a: "bha", b: "niacinamide", level: "ideal",
    title: "BHA + niacinamide",
    detail: "Le duo anti-imperfections : le BHA désobstrue, la niacinamide régule le sébum.",
  },
  {
    a: "azelaique", b: "niacinamide", level: "ideal",
    title: "Acide azélaïque + niacinamide",
    detail: "Ensemble contre rougeurs, imperfections et taches, très bien toléré.",
  },
  {
    a: "niacinamide", b: "apaisant", level: "ideal",
    title: "Niacinamide + hydratants",
    detail: "Un duo qui renforce la barrière cutanée et hydrate.",
  },
];

/** Évalue la compatibilité de deux produits utilisés dans la même routine. */
export function compatibility(x: Side, y: Side): { level: Level; reasons: Reason[] } {
  const fx = familiesOf(x.analysis);
  const fy = familiesOf(y.analysis);
  const rinse = x.rinseOff || y.rinseOff;
  const reasons: Reason[] = [];

  for (const r of RULES) {
    const hit = r.same
      ? fx.has(r.a) && fy.has(r.b)
      : (fx.has(r.a) && fy.has(r.b)) || (fx.has(r.b) && fy.has(r.a));
    if (!hit) continue;
    let level = r.level;
    let detail = r.detail;
    // Un produit rincé reste peu de temps sur la peau : on atténue d'un cran.
    if (rinse && level === "eviter") {
      level = "precaution";
      detail += " L'un des deux étant rincé, le risque est moindre.";
    }
    reasons.push({ level, title: r.title, detail, tip: r.tip });
  }

  if (!reasons.length) {
    reasons.push({ level: "ok", title: "Aucune interaction connue", detail: "Ces deux produits peuvent être utilisés dans la même routine." });
  }
  reasons.sort((a, b) => RANK[b.level] - RANK[a.level]);
  // Si le verdict est négatif, on n'affiche que les raisons qui l'expliquent.
  const shown = RANK[reasons[0].level] >= 2 ? reasons.filter((r) => RANK[r.level] >= 2) : reasons;
  return { level: reasons[0].level, reasons: shown };
}

export function productSide(p: Product): Side {
  return { analysis: analyzeProduct(p), rinseOff: RINSE_OFF.includes(p.category) };
}

/** Produits du catalogue classés selon leur compatibilité avec un produit donné. */
export function pairings(side: Side, excludeSlug?: string) {
  const all = PRODUCTS.filter((p) => p.slug !== excludeSlug).map((p) => ({ product: p, ...compatibility(side, productSide(p)) }));
  const byScore = (a: (typeof all)[number], b: (typeof all)[number]) => analyzeProduct(b.product).score - analyzeProduct(a.product).score;
  return {
    ideal: all.filter((x) => x.level === "ideal").sort(byScore),
    avoid: all.filter((x) => x.level === "eviter" || x.level === "precaution").sort((a, b) => RANK[b.level] - RANK[a.level] || byScore(a, b)),
  };
}
