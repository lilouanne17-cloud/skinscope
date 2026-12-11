import { OFFERS } from "@/lib/plans";
import { activePromo, promoEnd } from "@/lib/promo";
import { OfferCard } from "@/components/PlanPicker";
import { PageHero } from "@/components/DarkBand";

export const revalidate = 600;

export const metadata = {
  title: "Abonnement",
  description: "Découverte gratuite, Premium à 4,99 € par mois ou 39,99 € par an : votre routine complète, dans votre budget, avec des produits qui vont bien ensemble.",
};

export default function TarifsPage() {
  const promo = activePromo();
  return (
    <div className="space-y-8">
      <PageHero center title="Une formule simple" text="Sans publicité, sans lien sponsorisé : les produits conseillés ne sont pas à vendre.">
        {promo && (
          <p className="mx-auto mt-5 w-fit rounded-full bg-white/10 px-4 py-1.5 text-sm text-blush-200 ring-1 ring-white/15">
            {promo.name} jusqu&apos;au {promoEnd(promo)}
          </p>
        )}
      </PageHero>
      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
        {OFFERS.map((o) => (
          <OfferCard key={o.name} offer={o} promo={promo} href={o.plan === "gratuit" ? "/" : `/abonnement?plan=premium&cycle=${o.cycle}`} />
        ))}
      </div>
      <p className="text-center text-xs text-stone-500">Sans engagement · résiliable à tout moment</p>
    </div>
  );
}
