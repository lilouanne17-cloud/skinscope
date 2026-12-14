import { HAIR_PRODUCTS } from "@/data/hair-products";

/* ---------- Types ---------- */

export type Scalp = "gras" | "normal" | "sec" | "sensible";
export type HairTexture = "lisses" | "ondules" | "boucles" | "crepus";
export type HairThickness = "fins" | "moyens" | "epais";
export type HairConcern = "pellicules" | "chute" | "secs" | "abimes" | "frisottis" | "colores" | "volume";
export type HairCategory = "shampoing" | "apres-shampoing" | "masque" | "sans-rincage" | "huile";

export interface HairProduct {
  slug: string;
  brand: string;
  name: string;
  category: HairCategory;
  price: number;
  volume: number;
  scalp: Scalp[];
  hair: HairTexture[];
  concerns: HairConcern[];
  description: string;
  inci: string;
  image: string;
  source: string;
}

export interface HairProfile {
  scalp: Scalp | null;
  texture: HairTexture | null;
  thickness: HairThickness | null;
  concerns: HairConcern[];
  noFragrance: boolean;
}

export const EMPTY_HAIR: HairProfile = { scalp: null, texture: null, thickness: null, concerns: [], noFragrance: false };

/* ---------- Libellés ---------- */

export const SCALP: Record<Scalp, { label: string; hint: string }> = {
  gras: { label: "Gras", hint: "Les racines regraissent en 1 ou 2 jours" },
  normal: { label: "Normal", hint: "Ni gras ni sec, pas d'inconfort" },
  sec: { label: "Sec", hint: "Il tiraille, peut peler un peu" },
  sensible: { label: "Sensible", hint: "Il gratte, rougit ou réagit facilement" },
};

export const TEXTURE: Record<HairTexture, { label: string; hint: string }> = {
  lisses: { label: "Lisses", hint: "Ils tombent droit" },
  ondules: { label: "Ondulés", hint: "Ils forment des vagues" },
  boucles: { label: "Bouclés", hint: "Des boucles bien dessinées" },
  crepus: { label: "Frisés ou crépus", hint: "Des spirales serrées ou en zigzag" },
};

export const THICKNESS: Record<HairThickness, { label: string; hint: string }> = {
  fins: { label: "Fins", hint: "Ils manquent vite de volume" },
  moyens: { label: "Moyens", hint: "Ni fins ni épais" },
  epais: { label: "Épais", hint: "Beaucoup de matière" },
};

export const HAIR_CONCERNS: Record<HairConcern, { label: string; hint: string }> = {
  pellicules: { label: "Pellicules", hint: "Petites peaux, démangeaisons" },
  chute: { label: "Chute", hint: "Plus de cheveux que d'habitude" },
  secs: { label: "Cheveux secs", hint: "Rêches, ternes, ils boivent les soins" },
  abimes: { label: "Abîmés, cassants", hint: "Pointes fourchues, lissages, décolorations" },
  frisottis: { label: "Frisottis", hint: "Ils gonflent à l'humidité" },
  colores: { label: "Colorés", hint: "Coloration, mèches, balayage" },
  volume: { label: "Manque de volume", hint: "Ils retombent à plat" },
};

export const HAIR_CATEGORY: Record<HairCategory, string> = {
  shampoing: "Shampooing",
  "apres-shampoing": "Après-shampooing",
  masque: "Masque",
  "sans-rincage": "Soin sans rinçage",
  huile: "Huile",
};

/* ---------- Lecture de la composition ---------- */

export interface HairAnalysis {
  /** Sulfate décapant (sodium/ammonium lauryl sulfate) */
  sulfateFort: boolean;
  /** Tout sulfate classique (laureth ou lauryl sulfate) */
  sulfate: boolean;
  /** Silicones qui ne partent qu'avec un shampooing à sulfates */
  siliconeLourd: boolean;
  parfum: boolean;
  proteines: boolean;
  /** Beurres et huiles riches */
  riche: boolean;
  antipelliculaire: boolean;
}

const has = (inci: string, re: RegExp) => re.test(inci.toLowerCase());

export function analyzeHair(p: HairProduct): HairAnalysis {
  return analyzeHairInci(p.inci);
}

export function analyzeHairInci(i: string): HairAnalysis {
  return {
    sulfateFort: has(i, /(sodium|ammonium|tea)[- ]lauryl sulfate/),
    sulfate: has(i, /(lauryl|laureth|coceth|myreth) sulfate(?!s?u)/),
    siliconeLourd: has(i, /\b(amodimethicone|dimethicone|dimethiconol|phenyl trimethicone)\b/) && !has(i, /peg-\d+ dimethicone/),
    parfum: has(i, /\b(parfum|fragrance)\b/),
    proteines: has(i, /keratin|hydrolyzed (wheat|silk|soy|rice|oat|vegetable|collagen)|protein/),
    riche: has(i, /butyrospermum|shea butter|theobroma cacao|cocos nucifera (oil|\(coconut\) oil)|coconut oil|ricinus communis|mangifera|olea europaea/),
    antipelliculaire: has(i, /piroctone|pyrithione|climbazole|salicylic acid|ketoconazole|selenium sulfide|ciclopirox|ichthyol|zinc gluconate/),
  };
}

/* ---------- Fiche express d'un produit cheveux (scan) ---------- */

export interface HairReport {
  flags: HairAnalysis;
  /** Douceur de la formule pour le cuir chevelu, sur 100 (repère, pas une note de qualité absolue) */
  douceur: number;
  good: string[];
  watch: string[];
  suits: string[];
  lessFor: string[];
  count: number;
}

export function hairReport(inci: string): HairReport {
  const f = analyzeHairInci(inci);
  const low = inci.toLowerCase();
  const alcool = /alcohol denat|\bsd alcohol\b/.test(low);
  const doux = /coco-glucoside|decyl glucoside|lauryl glucoside|sodium cocoyl isethionate|cocamidopropyl betaine|sodium lauroyl sarcosinate|disodium cocoamphodiacetate/.test(low);
  const hydratant = /glycerin|panthenol|aloe barbadensis|sodium hyaluronate|betaine\b/.test(low);
  let d = 100;
  if (f.sulfateFort) d -= 35;
  else if (f.sulfate) d -= 18;
  if (f.parfum) d -= 10;
  if (alcool) d -= 12;
  const good: string[] = [];
  const watch: string[] = [];
  const suits: string[] = [];
  const lessFor: string[] = [];
  if (!f.sulfate && doux) good.push("Lavants doux, sans sulfates classiques");
  if (f.proteines) good.push("Protéines : renforcent la fibre des cheveux abîmés");
  if (f.riche) good.push("Beurres ou huiles riches : nourrissent les longueurs");
  if (hydratant) good.push("Agents hydratants (glycérine, panthénol, aloe vera…)");
  if (f.antipelliculaire) good.push("Actif antipelliculaire");
  if (f.sulfateFort) watch.push("Sulfate décapant : lave fort, peut dessécher et irriter");
  else if (f.sulfate) watch.push("Sulfate classique : lave bien, un peu desséchant");
  if (f.siliconeLourd) watch.push("Silicones : lissent et font briller, mais s'accumulent sans shampooing à sulfates");
  if (f.parfum) watch.push("Parfum ajouté");
  if (alcool) watch.push("Alcool desséchant");
  if (!f.sulfate) suits.push("Cuir chevelu sensible", "Cheveux colorés", "Boucles et cheveux crépus");
  if (f.sulfate) suits.push("Cuir chevelu qui regraisse vite");
  if (f.riche) suits.push("Cheveux secs ou épais");
  if (f.proteines) suits.push("Cheveux abîmés ou décolorés");
  if (f.siliconeLourd) suits.push("Cheveux à lisser ou à démêler");
  if (f.antipelliculaire) suits.push("Pellicules");
  if (f.riche) lessFor.push("Cheveux fins (risque d'alourdir)");
  if (f.sulfateFort) lessFor.push("Cuir chevelu sensible", "Boucles");
  if (f.siliconeLourd) lessFor.push("Routine sans sulfates (dépôt)");
  if (f.proteines) lessFor.push("Cheveux qui deviennent raides avec trop de protéines");
  return {
    flags: f,
    douceur: Math.max(0, d),
    good,
    watch,
    suits: [...new Set(suits)],
    lessFor: [...new Set(lessFor)],
    count: inci.split(/,(?![^(]*\))/).filter((x) => x.trim()).length,
  };
}

/* ---------- Note d'un produit pour un profil ---------- */

export interface Scored {
  product: HairProduct;
  score: number;
  reasons: string[];
  warnings: string[];
}

export function scoreHair(p: HairProduct, prof: HairProfile): Scored | null {
  const a = analyzeHair(p);
  if (prof.noFragrance && a.parfum) return null;
  let s = 45;
  const reasons: string[] = [];
  const warnings: string[] = [];
  const curly = prof.texture === "boucles" || prof.texture === "crepus";

  if (prof.scalp && p.category === "shampoing") {
    if (p.scalp.includes(prof.scalp)) {
      s += 20;
      reasons.push(`Adapté à un cuir chevelu ${SCALP[prof.scalp].label.toLowerCase()}`);
    } else s -= 25;
  }
  if (prof.texture) {
    if (p.hair.includes(prof.texture)) {
      s += 15;
      if (p.category !== "shampoing") reasons.push(`Pensé pour les cheveux ${TEXTURE[prof.texture].label.toLowerCase()}`);
    } else s -= 20;
  }
  const matched = prof.concerns.filter((c) => p.concerns.includes(c));
  s += Math.min(matched.length, 2) * 12;
  if (matched.length) reasons.push(`Pour : ${matched.map((c) => HAIR_CONCERNS[c].label.toLowerCase()).join(", ")}`);

  if (p.category === "shampoing") {
    if (prof.scalp === "sensible" && a.sulfateFort) (s -= 30), warnings.push("Contient un sulfate décapant");
    else if (prof.scalp === "sensible" && a.sulfate) s -= 10;
    if (!a.sulfate && (curly || prof.scalp === "sensible" || prof.concerns.includes("colores"))) (s += 10), reasons.push("Sans sulfates, plus doux");
    if (curly && a.sulfate) s -= 15;
    if (prof.concerns.includes("colores") && a.sulfate) s -= 10;
    if (prof.concerns.includes("pellicules")) {
      if (p.concerns.includes("pellicules")) (s += 25), reasons.push(a.antipelliculaire ? "Contient un actif antipelliculaire" : "Traite les pellicules");
      else s -= 30;
    }
    if (prof.scalp === "gras" && a.riche) s -= 10;
  } else {
    if (prof.thickness === "fins" && a.riche) s -= p.category === "masque" ? 5 : 18;
    if (prof.thickness === "fins" && p.category === "huile" && a.riche) warnings.push("Riche pour des cheveux fins : très peu, sur les pointes");
    if (prof.scalp === "gras" && p.category === "huile") s -= 8;
    if (curly && a.riche && p.category !== "apres-shampoing") (s += 6), reasons.push("Nourrit les boucles en profondeur");
  }
  if (a.proteines && prof.concerns.includes("abimes")) (s += 6), reasons.push("Apporte des protéines aux cheveux abîmés");
  if (prof.noFragrance === false && a.parfum && prof.scalp === "sensible" && p.category === "shampoing") s -= 5;
  return { product: p, score: Math.max(0, Math.min(100, Math.round(s))), reasons, warnings };
}

/* ---------- Routine ---------- */

export interface HairStep {
  id: HairCategory;
  label: string;
  when: string;
  essential: boolean;
}

export const HAIR_STEPS: HairStep[] = [
  { id: "shampoing", label: "Shampooing", when: "À chaque lavage", essential: true },
  { id: "apres-shampoing", label: "Après-shampooing", when: "À chaque lavage, sur les longueurs", essential: true },
  { id: "masque", label: "Masque", when: "1 fois par semaine", essential: false },
  { id: "sans-rincage", label: "Soin sans rinçage", when: "Sur cheveux essorés", essential: false },
  { id: "huile", label: "Huile", when: "Quelques gouttes sur les pointes", essential: false },
];

/** Gestes conseillés d'office selon le profil (modifiables par la personne). */
export function defaultHairSteps(prof: HairProfile): HairCategory[] {
  const curly = prof.texture === "boucles" || prof.texture === "crepus";
  const dry = prof.concerns.some((c) => c === "secs" || c === "abimes" || c === "frisottis" || c === "colores");
  const steps: HairCategory[] = ["shampoing", "apres-shampoing"];
  if (curly || dry) steps.push("masque");
  if (curly || prof.concerns.includes("frisottis")) steps.push("sans-rincage");
  if (dry && prof.thickness !== "fins" && prof.scalp !== "gras" && !curly) steps.push("huile");
  return steps;
}

export interface HairPick extends Scored {
  step: HairStep;
}

export type HairRoutine =
  | { ok: true; picks: HairPick[]; total: number; avgScore: number; notes: string[]; dropped: HairCategory[] }
  | { ok: false; minBudget: number };

/** Pénalités quand deux produits se contredisent dans la même routine. */
function conflicts(set: Scored[], prof: HairProfile): { penalty: number; notes: string[] } {
  let penalty = 0;
  const notes: string[] = [];
  const shampoo = set.find((x) => x.product.category === "shampoing");
  const others = set.filter((x) => x.product.category !== "shampoing");
  if (shampoo && !analyzeHair(shampoo.product).sulfate) {
    const heavy = others.filter((x) => analyzeHair(x.product).siliconeLourd);
    if (heavy.length) {
      penalty += 20 * heavy.length;
      notes.push("Avec un shampooing sans sulfates, les silicones lourds s'accumulent : on les écarte.");
    }
  }
  const prot = set.filter((x) => analyzeHair(x.product).proteines).length;
  if (prot >= 3) {
    penalty += 15;
    notes.push("Trois soins à protéines, c'est trop : les cheveux deviennent rêches.");
  }
  if (prof.thickness === "fins" && others.filter((x) => analyzeHair(x.product).riche && x.product.category !== "masque").length >= 2) {
    penalty += 15;
    notes.push("Deux soins riches sans rinçage alourdiraient des cheveux fins.");
  }
  return { penalty, notes };
}

const POOL = 6;

/**
 * Choisit un produit par geste : meilleure note totale, sans produits qui se contredisent,
 * et sans dépasser le budget (prix d'achat de la routine).
 */
export function buildHairRoutine(prof: HairProfile, stepIds: HairCategory[], budget: number): HairRoutine {
  const full = solve(prof, stepIds, budget);
  if (full.ok) return full;
  // Budget trop serré : on garde l'essentiel (shampooing + après-shampooing) plutôt que de ne rien proposer.
  const essentials = stepIds.filter((id) => HAIR_STEPS.find((s) => s.id === id)?.essential);
  if (essentials.length === stepIds.length) return full;
  const lite = solve(prof, essentials, budget);
  if (lite.ok) return { ...lite, dropped: stepIds.filter((id) => !essentials.includes(id)) };
  return lite;
}

function solve(prof: HairProfile, stepIds: HairCategory[], budget: number): HairRoutine {
  const steps = HAIR_STEPS.filter((s) => stepIds.includes(s.id));
  const pools = steps.map((st) =>
    HAIR_PRODUCTS.filter((p) => p.category === st.id)
      .map((p) => scoreHair(p, prof))
      .filter((x): x is Scored => !!x && x.score >= 40)
      .sort((a, b) => b.score - a.score || a.product.price - b.product.price)
      .slice(0, POOL),
  );
  if (pools.some((p) => !p.length)) return { ok: false, minBudget: 0 };

  let best: { set: Scored[]; value: number; notes: string[] } | null = null;
  let cheapest = Infinity;
  const cur: Scored[] = [];
  const walk = (i: number, cost: number) => {
    if (i === pools.length) {
      cheapest = Math.min(cheapest, cost);
      if (cost > budget + 1e-9) return;
      const { penalty, notes } = conflicts(cur, prof);
      const value = cur.reduce((t, x) => t + x.score, 0) - penalty - cost * 0.05;
      if (!best || value > best.value) best = { set: [...cur], value, notes };
      return;
    }
    for (const x of pools[i]) {
      cur.push(x);
      walk(i + 1, cost + x.product.price);
      cur.pop();
    }
  };
  walk(0, 0);
  const b = best as { set: Scored[]; value: number; notes: string[] } | null;
  if (!b) return { ok: false, minBudget: Math.ceil(cheapest) };
  const picks = b.set.map((x, i) => ({ ...x, step: steps[i] }));
  const total = picks.reduce((t, x) => t + x.product.price, 0);
  return { ok: true, picks, total, avgScore: Math.round(picks.reduce((t, x) => t + x.score, 0) / picks.length), notes: b.notes, dropped: [] };
}

/** Conseils de gestes selon le profil. */
export function hairTips(prof: HairProfile): string[] {
  const t: string[] = [];
  if (prof.scalp === "gras") t.push("Massez le cuir chevelu du bout des doigts, sans frotter : frotter relance le sébum. Eau tiède, pas chaude.");
  if (prof.scalp === "sec" || prof.scalp === "sensible") t.push("Espacez les shampooings si possible et rincez à l'eau tiède. Un seul passage de shampooing suffit.");
  if (prof.texture === "boucles" || prof.texture === "crepus") t.push("Démêlez sous la douche avec l'après-shampooing, aux doigts ou au peigne large, jamais à sec.");
  if (prof.concerns.includes("abimes") || prof.concerns.includes("colores")) t.push("Protégez de la chaleur : séchez à température moyenne et évitez le lisseur sur cheveux mouillés.");
  if (prof.concerns.includes("chute")) t.push("Une chute qui dure plus de 3 mois ou se fait par plaques mérite l'avis d'un médecin ou d'un dermatologue.");
  if (prof.concerns.includes("pellicules")) t.push("Laissez poser le shampooing antipelliculaire 2 à 3 minutes avant de rincer, c'est ce qui le rend efficace.");
  t.push("Appliquez après-shampooing et masque sur les longueurs, pas sur les racines.");
  return t;
}
