import { Check } from "lucide-react";
import Link from "next/link";
import { PLANS } from "@/lib/plans";
import { eur } from "@/lib/pricing";
import { activePromo, promoEnd, promoKeep, promoPrice } from "@/lib/promo";

export const revalidate = 600;

export const metadata = {
  title: "Abonnement",
  description: "Découverte gratuite, ou Premium à 4,99 € par mois pour votre routine complète, dans votre budget, avec des produits qui vont bien ensemble.",
};

export default function TarifsPage() {
  const promo = activePromo();
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-serif text-4xl">Une formule simple</h1>
        <p className="mt-2 text-stone-600">Sans publicité, sans lien sponsorisé : les produits conseillés ne sont pas à vendre.</p>
        {promo && (
          <p className="mx-auto mt-4 w-fit rounded-full bg-blush-50 px-4 py-1.5 text-sm text-blush-800 ring-1 ring-blush-200">
            {promo.name} jusqu&apos;au {promoEnd(promo)}
          </p>
        )}
      </div>
      <div className="mx-auto grid max-w-3xl gap-5 md:grid-cols-2">
        {PLANS.map((p) => {
          const reduced = p.monthly ? promoPrice(promo, "mensuel") : null;
          const premium = p.id === "premium";
          return (
            <div key={p.id} className={`card flex flex-col p-6 ${premium ? "order-first ring-2 ring-blush-500 md:order-none" : ""}`}>
              <div className="font-serif text-2xl">{p.name}</div>
              <p className="text-sm text-stone-500">{p.tagline}</p>
              <div className="mt-3">
                {reduced != null && <span className="mr-2 text-xl text-stone-400 line-through">{eur(p.monthly)}</span>}
                <span className="text-4xl font-semibold">{p.monthly ? eur(reduced ?? p.monthly) : "0 €"}</span>{" "}
                <span className="text-stone-500">{p.monthly ? "/ mois" : "pour toujours"}</span>
              </div>
              {reduced != null && promo && <p className="text-xs text-blush-700">Prix réduit {promoKeep(promo)}</p>}
              {p.yearly && <p className="text-xs text-stone-500">ou {eur(p.yearly)} / an</p>}
              <ul className="mt-5 flex-1 space-y-2 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-600" />{f}</li>
                ))}
              </ul>
              <Link href={premium ? "/abonnement?plan=premium&cycle=mensuel" : "/"} className={`${premium ? "btn-primary" : "btn-ghost"} mt-6`}>
                {premium ? "Choisir Premium" : "Faire mon diagnostic gratuit"}
              </Link>
            </div>
          );
        })}
      </div>
      <p className="text-center text-xs text-stone-500">Sans engagement · résiliable à tout moment</p>
    </div>
  );
}
