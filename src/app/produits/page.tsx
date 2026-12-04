import { ProductExplorer } from "@/components/ProductExplorer";

export const metadata = {
  title: "Trouver un produit",
  description: "Soins classés par note de composition, type de peau et prix au 100 ml. Filtrez par budget, sans parfum, grossesse ou préoccupation.",
};

export default async function ProduitsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  return (
    <div>
      <h1 className="font-serif text-4xl">Annuaire des produits</h1>
      <p className="mt-1 text-stone-600">Filtrez par besoin, par composition et par budget.</p>
      <ProductExplorer initial={sp} />
    </div>
  );
}
