import { ProductExplorer } from "@/components/ProductExplorer";
import { PageHero } from "@/components/DarkBand";
import { UniverseTabs } from "@/components/RoutineTabs";

export const metadata = {
  title: "Trouver un produit",
  description: "Choisissez un type de soin, puis affinez selon votre peau, votre besoin et votre budget. Chaque produit est noté d'après sa liste d'ingrédients.",
};

export default async function ProduitsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  return (
    <div className="space-y-10">
      <PageHero top={<UniverseTabs base="/produits" dark />} title="Quel soin cherchez-vous ?" text="Choisissez un type de soin, puis affinez selon votre peau et votre budget." />
      <ProductExplorer initial={sp} />
    </div>
  );
}
