import type { Analysis } from "./analyze";
import type { Category } from "./types";

/** Quand appliquer un produit, d'après ses actifs (repères généraux). */
export interface Usage {
  when: string;
  often: string;
  notes: string[];
}

const RETINOIDS = ["retinol", "retinal", "hpr"];
const ACIDS = ["glycolic-acid", "lactic-acid", "mandelic-acid", "salicylic-acid", "gluconolactone"];
const VIT_C = ["ascorbic-acid", "ethyl-ascorbic-acid", "ascorbyl-glucoside"];
const FILTERS = ["zinc-oxide", "titanium-dioxide", "tinosorb-s", "uvinul-a-plus", "ethylhexyl-triazone", "avobenzone", "octocrylene", "homosalate", "octinoxate"];
const CLAYS = ["kaolin", "charcoal"];

export function usageFor(a: Analysis, category?: Category): Usage {
  const has = (slugs: string[], within = 99) => a.items.some((it) => it.ingredient && slugs.includes(it.ingredient.slug) && it.position <= within);
  const filters = a.items.filter((it) => it.ingredient && FILTERS.includes(it.ingredient.slug)).length;
  const rinse = category === "nettoyant" || category === "demaquillant";

  if (category === "spf" || filters >= 2) {
    return { when: "Le matin", often: "Tous les jours, même en hiver", notes: ["Dernière étape de la routine, après la crème.", "À renouveler toutes les deux heures en plein soleil."] };
  }
  if (category === "masque" || (has(CLAYS, 6) && !rinse)) {
    return { when: "Le soir, sur peau propre", often: "1 à 2 fois par semaine", notes: ["Laissez poser le temps indiqué, puis rincez à l'eau tiède."] };
  }
  if (has(RETINOIDS)) {
    return {
      when: "Le soir",
      often: "2 à 3 soirs par semaine pour commencer",
      notes: [
        "Augmentez peu à peu si la peau le supporte.",
        "Pas le même soir qu'un exfoliant (AHA, BHA).",
        "Protection solaire indispensable le lendemain matin.",
        "À éviter pendant la grossesse et l'allaitement.",
      ],
    };
  }
  if (has(ACIDS) && !rinse) {
    return {
      when: "Le soir",
      often: "2 à 3 fois par semaine",
      notes: ["Exfoliant : jamais le même soir que le rétinol.", "Protection solaire le lendemain matin."],
    };
  }
  if (has(VIT_C, 10)) {
    return { when: "Le matin", often: "Tous les jours", notes: ["Avant la crème, puis la protection solaire par-dessus.", "Refermez bien le flacon : la vitamine C s'abîme à l'air et à la lumière."] };
  }
  if (rinse) {
    return { when: "Le soir, et le matin si besoin", often: "Tous les jours", notes: ["Massez sur peau humide, puis rincez bien."] };
  }
  return { when: "Matin et soir", often: "Tous les jours", notes: ["Sur peau propre, avant les textures les plus riches."] };
}
