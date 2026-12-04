import { CardMatch } from "@/components/CardMatch";

export const metadata = {
  title: "Associer mes produits",
  description: "Rétinol et acides, vitamine C et niacinamide : vérifiez si deux soins s'utilisent ensemble, avec le verdict et le bon moment pour les appliquer.",
};

export default async function AssocierPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  return (
    <div>
      <div className="text-center">
        <h1 className="font-serif text-4xl">Puis-je les utiliser ensemble ?</h1>
        <p className="mt-1 text-stone-600">Posez deux produits sur les cartes, retournez-les : on vous dit s&apos;ils sont compatibles.</p>
      </div>
      <CardMatch initialA={sp.a} initialB={sp.b} />
    </div>
  );
}
