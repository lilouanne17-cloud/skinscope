import { IngredientExplorer } from "@/components/IngredientExplorer";

export const metadata = {
  title: "Dictionnaire des ingrédients",
  description: "Les ingrédients cosmétiques expliqués simplement : à quoi ils servent, leur note, s'ils bouchent les pores, et s'ils conviennent pendant la grossesse.",
};

export default function IngredientsPage() {
  return (
    <div>
      <h1 className="font-serif text-4xl">Dictionnaire des ingrédients</h1>
      <p className="mt-1 text-stone-600">Rôle, note, comédogénicité et potentiel irritant de chaque ingrédient INCI.</p>
      <IngredientExplorer />
    </div>
  );
}
