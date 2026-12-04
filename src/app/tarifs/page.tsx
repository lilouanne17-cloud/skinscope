import { Check } from "lucide-react";
import Link from "next/link";
import { PLANS } from "@/lib/plans";
import { eur } from "@/lib/pricing";

export const metadata = {
  title: "Abonnements",
  description: "Découverte gratuite, Premium à 4,99 € par mois, Pro à 29 € par mois. Sans publicité ni lien sponsorisé : les notes ne sont pas à vendre.",
};

export default function TarifsPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-serif text-4xl">Nos abonnements</h1>
        <p className="mt-2 text-stone-600">Sans publicité, sans liens sponsorisés : les scores ne sont pas à vendre.</p>
        <Link href="/" className="mt-1 inline-block py-2 text-sm text-blush-700 hover:underline">Pas sûre ? Faites le questionnaire (2 min)</Link>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.id} className={`card flex flex-col p-6 ${p.id === "premium" ? "order-first ring-2 ring-blush-500 md:order-none" : ""}`}>
            {p.id === "premium" && <span className="mb-2 self-start rounded-full bg-blush-100 px-2 py-0.5 text-xs font-medium text-blush-700">Recommandé</span>}
            <div className="font-serif text-2xl">{p.name}</div>
            <p className="text-sm text-stone-500">{p.tagline}</p>
            <div className="mt-3">
              <span className="text-4xl font-semibold">{p.monthly ? eur(p.monthly) : "0 €"}</span>{" "}
              <span className="text-stone-500">{p.monthly ? "/ mois" : "pour toujours"}</span>
            </div>
            {p.yearly && <p className="text-xs text-stone-500">ou {eur(p.yearly)} / an</p>}
            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-600" />{f}</li>
              ))}
            </ul>
            <Link href={`/abonnement?plan=${p.id}`} className={`${p.id === "premium" ? "btn-primary" : "btn-ghost"} mt-6`}>
              {p.monthly ? `Choisir ${p.name}` : "Commencer gratuitement"}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
