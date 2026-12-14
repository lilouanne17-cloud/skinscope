import { IngredientExplorer } from "@/components/IngredientExplorer";
import { PageHero } from "@/components/DarkBand";
import { ProductScanner } from "@/components/ProductScanner";
import { Decoder } from "@/components/Decoder";
import { UniverseTabs } from "@/components/RoutineTabs";

export const metadata = {
  title: "Dictionnaire des ingrédients",
  description: "Les ingrédients cosmétiques expliqués simplement : à quoi ils servent, leur note, s'ils bouchent les pores, et s'ils conviennent pendant la grossesse.",
};

export default function IngredientsPage() {
  return (
    <div className="space-y-10">
      <PageHero top={<UniverseTabs base="/ingredients" dark />} title="Dictionnaire des ingrédients" text="Scannez un produit pour savoir ce qu'il vaut, ou cherchez un ingrédient dans la liste.">
        <div className="fade-up mt-8 [animation-delay:.12s]">
          <ProductScanner />
        </div>
      </PageHero>
      <div className="-mt-10">
        <Decoder />
      </div>
      <IngredientExplorer />
    </div>
  );
}
