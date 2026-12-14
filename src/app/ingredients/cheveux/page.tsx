import { PageHero } from "@/components/DarkBand";
import { Decoder } from "@/components/Decoder";
import { ProductScanner } from "@/components/ProductScanner";
import { UniverseTabs } from "@/components/RoutineTabs";

export const metadata = {
  title: "Ingrédients des soins cheveux",
  description: "Sulfates, silicones, protéines, beurres, actifs antipelliculaires : ce que contiennent vos shampooings et soins, expliqué simplement.",
};

// Repères généraux, écrits pour être compris sans connaître la chimie.
const FAMILIES = [
  {
    name: "Sulfates",
    inci: "Sodium Lauryl Sulfate, Sodium Laureth Sulfate, Ammonium Lauryl Sulfate",
    what: "Les lavants qui font beaucoup de mousse. Ils nettoient fort et retirent bien le sébum et les silicones.",
    for: "Cuir chevelu qui regraisse vite, cheveux lisses et épais.",
    careful: "Cuir chevelu sensible, boucles, cheveux secs ou colorés : ils peuvent dessécher et ternir la couleur plus vite.",
  },
  {
    name: "Lavants doux",
    inci: "Coco-Glucoside, Decyl Glucoside, Sodium Cocoyl Isethionate, Cocamidopropyl Betaine",
    what: "Ils lavent sans décaper. La mousse est plus légère, c'est normal.",
    for: "Cuir chevelu sensible, boucles et cheveux crépus, cheveux colorés, lavages fréquents.",
    careful: "Ils retirent moins bien les silicones : un shampooing plus lavant de temps en temps peut aider.",
  },
  {
    name: "Silicones",
    inci: "Dimethicone, Amodimethicone, Dimethiconol, Phenyl Trimethicone",
    what: "Ils gainent le cheveu : il est plus lisse, plus brillant et se démêle mieux.",
    for: "Cheveux épais, frisottis, cheveux lissés au fer ou au sèche-cheveux.",
    careful: "Ils s'accumulent si on n'utilise que des shampooings doux : cheveux plats et lourds au bout de quelques semaines.",
  },
  {
    name: "Protéines",
    inci: "Hydrolyzed Keratin, Hydrolyzed Wheat Protein, Hydrolyzed Silk, Hydrolyzed Rice Protein",
    what: "Elles comblent les zones abîmées de la fibre et donnent de la tenue.",
    for: "Cheveux abîmés, décolorés, cassants.",
    careful: "En excès, les cheveux deviennent raides et cassants : alternez avec un soin sans protéines.",
  },
  {
    name: "Beurres et huiles riches",
    inci: "Butyrospermum Parkii (karité), Cocos Nucifera (coco), Ricinus Communis (ricin), Olea Europaea (olive)",
    what: "Ils nourrissent et assouplissent les longueurs.",
    for: "Cheveux secs, épais, bouclés ou crépus.",
    careful: "Cheveux fins : ils alourdissent vite. Gardez-les pour les pointes, en petite quantité.",
  },
  {
    name: "Actifs antipelliculaires",
    inci: "Piroctone Olamine, Zinc Pyrithione, Climbazole, Salicylic Acid, Selenium Sulfide",
    what: "Ils limitent la levure responsable de la plupart des pellicules ou décollent les squames.",
    for: "Pellicules, démangeaisons.",
    careful: "Laissez poser 2 à 3 minutes avant de rincer. Si rien ne change en un mois, parlez-en à un pharmacien ou un médecin.",
  },
  {
    name: "Parfum",
    inci: "Parfum, Fragrance, Limonene, Linalool, Citronellol, Geraniol",
    what: "Il donne l'odeur du produit. Les noms qui suivent sont des allergènes du parfum, signalés par la loi.",
    for: "Sans souci particulier pour la plupart des cuirs chevelus.",
    careful: "Cuir chevelu sensible ou allergies connues : choisissez sans parfum.",
  },
];

export default function IngredientsCheveuxPage() {
  return (
    <div className="space-y-10">
      <PageHero
        top={<UniverseTabs base="/ingredients" dark />}
        title="Ingrédients des soins cheveux"
        text="Scannez un shampooing ou un soin pour savoir à qui il convient, ou découvrez les grandes familles d'ingrédients."
      >
        <div className="fade-up mt-8 [animation-delay:.12s]">
          <ProductScanner mode="cheveux" />
        </div>
      </PageHero>
      <div className="-mt-10">
        <Decoder variant="cheveux" />
      </div>
      <section>
        <p className="label">Les grandes familles</p>
        <h2 className="font-serif text-3xl sm:text-4xl">
          Ce qu&apos;il y a dans <em className="text-blush-600">vos flacons.</em>
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FAMILIES.map((f) => (
            <article key={f.name} className="card p-5">
              <h3 className="text-lg font-semibold">{f.name}</h3>
              <p className="mt-1 text-xs text-stone-500">Sur l&apos;étiquette : {f.inci}</p>
              <p className="mt-3 text-sm text-stone-700">{f.what}</p>
              <p className="mt-3 text-sm"><span className="font-medium text-blush-700">Idéal pour : </span>{f.for}</p>
              <p className="mt-1.5 text-sm"><span className="font-medium text-[#9b2f4f]">À savoir : </span>{f.careful}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-stone-500">Des repères généraux, pas un avis médical.</p>
      </section>
    </div>
  );
}
