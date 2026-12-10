import { IngredientExplorer } from "@/components/IngredientExplorer";
import { PageHero } from "@/components/DarkBand";

export const metadata = {
  title: "Dictionnaire des ingrédients",
  description: "Les ingrédients cosmétiques expliqués simplement : à quoi ils servent, leur note, s'ils bouchent les pores, et s'ils conviennent pendant la grossesse.",
};

export default function IngredientsPage() {
  return (
    <div className="space-y-10">
      <PageHero title="Dictionnaire des ingrédients" text="Rôle, note, comédogénicité et potentiel irritant de chaque ingrédient INCI." />
      <IngredientExplorer />
    </div>
  );
}
