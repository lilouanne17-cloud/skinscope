import { ProductExplorer } from "@/components/ProductExplorer";

export const metadata = {
  title: "Trouver un produit",
  description: "Choisissez un type de soin, puis affinez selon votre peau, votre besoin et votre budget. Chaque produit est noté d'après sa liste d'ingrédients.",
};

export default async function ProduitsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  return (
    <div>
      <h1 className="font-serif text-4xl sm:text-5xl">Trouver un produit</h1>
      <p className="mt-2 max-w-xl text-stone-600">Choisissez un type de soin, puis affinez selon votre peau et votre budget.</p>
      <ProductExplorer initial={sp} />
    </div>
  );
}
