import { INGREDIENTS } from "@/data/ingredients";
import { PRODUCT_BY_SLUG } from "@/data/products";
import { analyzeProduct } from "./analyze";
import { familiesOf } from "./compat";
import { CONCERNS } from "./labels";
import type { Concern, Profile } from "./types";

export type Metric = "hydratation" | "confort" | "eclat" | "imperfections" | "rides" | "taches" | "rougeurs" | "pores";

export const METRICS: Record<Metric, { label: string; question: string; low: string; high: string }> = {
  hydratation: { label: "Hydratation", question: "Votre peau est-elle hydratée ?", low: "Tiraille", high: "Très confortable" },
  confort: { label: "Confort", question: "Votre peau est-elle calme (pas de picotements, rougeurs) ?", low: "Très réactive", high: "Très calme" },
  eclat: { label: "Éclat", question: "Comment trouvez-vous l'éclat de votre teint ?", low: "Terne", high: "Lumineux" },
  imperfections: { label: "Imperfections", question: "Et les imperfections ?", low: "Beaucoup", high: "Aucune" },
  rides: { label: "Fermeté", question: "Comment jugez-vous ridules et fermeté ?", low: "Très marquées", high: "Peau lisse" },
  taches: { label: "Taches", question: "Et les taches pigmentaires ?", low: "Très visibles", high: "Invisibles" },
  rougeurs: { label: "Rougeurs", question: "Et les rougeurs ?", low: "Très présentes", high: "Aucune" },
  pores: { label: "Pores", question: "Et vos pores ?", low: "Très visibles", high: "Discrets" },
};

const CONCERN_METRIC: Partial<Record<Concern, Metric>> = {
  acne: "imperfections",
  rides: "rides",
  taches: "taches",
  rougeurs: "rougeurs",
  pores: "pores",
  eclat: "eclat",
  deshydratation: "hydratation",
};

const METRIC_CONCERN: Partial<Record<Metric, Concern>> = Object.fromEntries(
  Object.entries(CONCERN_METRIC).map(([c, m]) => [m, c]),
) as Partial<Record<Metric, Concern>>;

/** Critères à noter : 3 de base + ceux liés aux préoccupations du profil. */
export function metricsFor(profile: Profile): Metric[] {
  const base: Metric[] = ["hydratation", "confort", "eclat"];
  for (const c of profile.concerns) {
    const m = CONCERN_METRIC[c];
    if (m && !base.includes(m)) base.push(m);
  }
  return base;
}

export const CONTEXTS = {
  stress: "Stress ou fatigue",
  saison: "Changement de saison / froid",
  soleil: "Exposition au soleil",
  cycle: "Cycle hormonal",
  nouveau: "Nouveau produit introduit",
  voyage: "Voyage / changement d'eau",
} as const;
export type Context = keyof typeof CONTEXTS;

export interface CheckIn {
  id: string;
  /** Date locale AAAA-MM-JJ */
  date: string;
  ratings: Partial<Record<Metric, number>>;
  reaction: "aucune" | "legere" | "forte";
  context: Context[];
  note: string;
  /** Photo compressée (data URL), stockée uniquement sur l'appareil */
  photo?: string;
}

export interface RoutineItem {
  slug: string;
  step: string;
}

export interface Tracking {
  routine: RoutineItem[];
  routineStart: string | null;
  checkIns: CheckIn[];
}

const KEY = "skinscope-suivi";
export const CHECKIN_EVERY_DAYS = 14;

export const EMPTY_TRACKING: Tracking = { routine: [], routineStart: null, checkIns: [] };

export function loadTracking(): Tracking {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...EMPTY_TRACKING, ...JSON.parse(raw) } : EMPTY_TRACKING;
  } catch {
    return EMPTY_TRACKING;
  }
}

/** Retourne false si l'espace de stockage du navigateur est plein (photos). */
export function saveTracking(t: Tracking): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(t));
    return true;
  } catch {
    return false;
  }
}

export function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function daysBetween(a: string, b: string): number {
  const [y1, m1, d1] = a.split("-").map(Number);
  const [y2, m2, d2] = b.split("-").map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

export function formatDate(d: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" }): string {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("fr-FR", opts);
}

/** Note globale 0–100 d'un point peau. */
export function globalScore(c: CheckIn): number {
  const vals = Object.values(c.ratings).filter((v): v is number => typeof v === "number");
  if (!vals.length) return 0;
  return Math.round(((vals.reduce((s, v) => s + v, 0) / vals.length - 1) / 4) * 100);
}

export interface Advice {
  kind: "positif" | "info" | "ajuster" | "alerte";
  title: string;
  text: string;
  action?: { label: string; href: string };
}

/** Bilan personnalisé à partir de l'historique, de la routine et du profil. */
export function advise(t: Tracking, profile: Profile): Advice[] {
  const out: Advice[] = [];
  const list = [...t.checkIns].sort((a, b) => a.date.localeCompare(b.date));
  const last = list.at(-1);
  const now = today();
  const products = t.routine.map((r) => PRODUCT_BY_SLUG.get(r.slug)).filter((p) => p !== undefined);
  const routineDays = t.routineStart ? daysBetween(t.routineStart, now) : null;

  if (!last) {
    out.push({ kind: "info", title: "Faites votre premier point peau", text: "Il servira de point de départ pour mesurer vos progrès." });
    return out;
  }

  // 1. Réaction cutanée : priorité absolue
  if (last.reaction !== "aucune") {
    const suspect = products
      .map((p) => {
        const a = analyzeProduct(p);
        const fam = familiesOf(a);
        let risk = Math.max(0, ...a.items.map((i) => i.ingredient?.irritancy ?? 0));
        if (fam.has("retinoide") || fam.has("aha")) risk += 2;
        if (a.flags.parfum?.length) risk += 1;
        if (["nettoyant", "demaquillant", "masque"].includes(p.category)) risk -= 1; // produit rincé
        return { p, risk };
      })
      .filter((x) => x.risk >= 2) // on n'accuse pas un produit doux
      .sort((x, y) => y.risk - x.risk)[0];
    out.push({
      kind: "alerte",
      title: last.reaction === "forte" ? "Votre peau a fortement réagi" : "Votre peau a un peu réagi",
      text: suspect
        ? `Le produit le plus susceptible d'irriter dans votre routine est « ${suspect.p.name} ». Suspendez-le une à deux semaines et gardez une routine douce (nettoyant, hydratant, SPF).${last.reaction === "forte" ? " Si la réaction persiste, consultez un médecin." : ""}`
        : `Aucun produit de votre routine n'est réputé irritant.${last.context.length ? " Le contexte noté (" + last.context.map((c) => CONTEXTS[c].toLowerCase()).join(", ") + ") peut l'expliquer." : " Pensez à un produit récemment ajouté ou à un changement d'habitude."} Gardez une routine douce le temps que la peau se calme.` + (last.reaction === "forte" ? " Si la réaction persiste, consultez un médecin." : ""),
      action: suspect ? { label: "Trouver une alternative plus douce", href: `/produits?cat=${suspect.p.category}&peau=sensible&sans=parfum` } : undefined,
    });
  }

  // 2. Évolution par critère depuis le début de la routine
  const baseline = list.find((c) => !t.routineStart || c.date >= t.routineStart) ?? list[0];
  if (list.length >= 2 && baseline !== last) {
    const ups: string[] = [];
    const flat: Metric[] = [];
    const downs: string[] = [];
    for (const m of Object.keys(last.ratings) as Metric[]) {
      const before = baseline.ratings[m];
      const after = last.ratings[m];
      if (before == null || after == null) continue;
      if (after > before) ups.push(METRICS[m].label.toLowerCase());
      else if (after < before) downs.push(METRICS[m].label.toLowerCase());
      else flat.push(m);
    }
    const since = formatDate(baseline.date, { day: "numeric", month: "long" });
    if (ups.length) out.push({ kind: "positif", title: "Ça progresse", text: `En mieux depuis le ${since} : ${ups.join(", ")}. Continuez ainsi.` });
    if (downs.length && last.reaction === "aucune") {
      const ctx = last.context.map((c) => CONTEXTS[c].toLowerCase());
      out.push({
        kind: "info",
        title: "Un léger recul",
        text: `En baisse : ${downs.join(", ")}.${ctx.length ? ` Cela peut venir du contexte (${ctx.join(", ")}).` : ""} Une seule mesure ne suffit pas : on regarde la tendance sur plusieurs points.`,
      });
    }

    // Après 6 semaines sans progrès sur une préoccupation : proposer d'ajuster
    if (routineDays != null && routineDays >= 42) {
      const present = new Set(products.flatMap((p) => analyzeProduct(p).keyActives));
      for (const m of flat) {
        const concern = METRIC_CONCERN[m];
        if (!concern || !profile.concerns.includes(concern)) continue;
        const ideas = INGREDIENTS.filter((i) => i.active && i.rating === "excellent" && i.benefits.includes(concern) && !present.has(i.slug) && !(profile.pregnant && i.pregnancy !== "ok"))
          // les actifs les plus spécialisés d'abord
          .sort((x, y) => x.benefits.length - y.benefits.length)
          .slice(0, 2)
          .map((i) => { const n = i.name.split(" (")[0]; return n[0].toLowerCase() + n.slice(1); });
        out.push({
          kind: "ajuster",
          title: `Pas de progrès sur « ${CONCERNS[concern].toLowerCase()} »`,
          text: `Après ${Math.floor(routineDays / 7)} semaines, ce critère ne bouge pas.${ideas.length ? ` Essayez un actif plus ciblé : ${ideas.join(" ou ")}.` : ""}`,
          action: { label: "Réactualiser ma routine", href: "/routine" },
        });
      }
    }
  }

  // 3. Patience au démarrage
  if (routineDays != null && routineDays < 28) {
    out.push({
      kind: "info",
      title: `Routine commencée il y a ${routineDays} jour${routineDays > 1 ? "s" : ""}`,
      text: "La peau se renouvelle en 4 à 6 semaines : attendez ce délai avant de juger l'efficacité d'un soin.",
    });
  }
  if (!t.routine.length) {
    out.push({
      kind: "info",
      title: "Enregistrez votre routine",
      text: "Pour relier vos progrès à vos produits, adoptez une routine depuis « Créer ma routine ».",
      action: { label: "Créer ma routine", href: "/routine" },
    });
  }

  // 4. Indices pour réévaluer le profil
  const hyd = last.ratings.hydratation;
  if (hyd != null && hyd <= 2) {
    if (last.context.includes("saison")) {
      out.push({ kind: "ajuster", title: "Peau déshydratée par le froid", text: "Passez à un hydratant plus riche le temps de l'hiver.", action: { label: "Voir les hydratants riches", href: "/produits?cat=hydratant&concern=deshydratation" } });
    } else if (profile.skinType === "grasse" || profile.skinType === "mixte") {
      out.push({ kind: "ajuster", title: "Votre peau semble plus sèche qu'indiqué", text: "Votre type de peau a peut-être changé (saison, âge, traitement). Refaites le questionnaire pour réévaluer votre profil.", action: { label: "Réévaluer mon profil", href: "/" } });
    }
  }
  const conf = last.ratings.confort;
  if (conf != null && conf <= 2 && profile.skinType !== "sensible" && last.reaction === "aucune") {
    out.push({ kind: "ajuster", title: "Votre peau est devenue réactive", text: "Si cela dure, indiquez « peau sensible » dans votre profil : nous écarterons les ingrédients irritants.", action: { label: "Modifier mon profil", href: "/profil" } });
  }

  // 5. Rappel
  const since = daysBetween(last.date, now);
  if (since >= CHECKIN_EVERY_DAYS) {
    out.unshift({ kind: "info", title: "C'est l'heure de votre point peau", text: `Votre dernier point date de ${since} jours.` });
  }
  return out;
}
