import Link from "next/link";

export const metadata = { title: "Tarifs — SkinScope" };

const PLANS = [
  {
    name: "Découverte",
    price: "0 €",
    period: "pour toujours",
    features: ["Annuaire et fiches produits", "Dictionnaire d'ingrédients", "5 analyses INCI / jour", "1 routine sauvegardée"],
    cta: "Commencer",
    href: "/produits",
  },
  {
    name: "Premium",
    price: "4,99 €",
    period: "/ mois",
    highlight: true,
    features: ["Analyses INCI illimitées", "Alertes allergènes personnalisées", "Routines illimitées + suivi budget mensuel", "Alertes baisse de prix & nouvelles alternatives", "Comparateur multi-produits"],
    cta: "Essai gratuit 14 jours",
    href: "/profil",
  },
  {
    name: "Pro",
    price: "29 €",
    period: "/ mois",
    features: ["Pour esthéticiennes, pharmacies et créateurs", "Fiches clients et routines partagées", "API d'analyse de composition", "Export PDF personnalisé"],
    cta: "Nous contacter",
    href: "/api/products",
  },
];

export default function TarifsPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-serif text-4xl">Des tarifs aussi transparents que nos analyses</h1>
        <p className="mt-2 text-stone-600">Sans publicité, sans liens sponsorisés : les scores ne sont pas à vendre.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.name} className={`card flex flex-col p-6 ${p.highlight ? "ring-2 ring-blush-500" : ""}`}>
            {p.highlight && <span className="mb-2 self-start rounded-full bg-blush-100 px-2 py-0.5 text-xs font-medium text-blush-700">Le plus populaire</span>}
            <div className="font-serif text-2xl">{p.name}</div>
            <div className="mt-2">
              <span className="text-4xl font-semibold">{p.price}</span> <span className="text-stone-500">{p.period}</span>
            </div>
            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2"><span className="text-emerald-600">✓</span>{f}</li>
              ))}
            </ul>
            <Link href={p.href} className={`${p.highlight ? "btn-primary" : "btn-ghost"} mt-6`}>{p.cta}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
