import { PageHero } from "@/components/DarkBand";
import { HairExplorer } from "@/components/HairExplorer";
import { UniverseTabs } from "@/components/RoutineTabs";

export const metadata = {
  title: "Soins cheveux",
  description: "Shampooings, après-shampooings, masques, soins sans rinçage et huiles : composition lue, douceur de la formule, prix au 100 ml.",
};

export default function ProduitsCheveuxPage() {
  return (
    <div className="space-y-10">
      <PageHero top={<UniverseTabs base="/produits" dark />} title="Quel soin pour vos cheveux ?" text="Choisissez un type de soin, puis affinez selon votre cuir chevelu et vos cheveux." />
      <HairExplorer />
    </div>
  );
}
