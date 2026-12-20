import { Check } from "lucide-react";
import Link from "next/link";
import { PLAN_BY_ID, type PlanId } from "@/lib/plans";
import { eur } from "@/lib/pricing";
import { activePromo, promoEnd, promoKeep, promoPrice } from "@/lib/promo";
import { PayButton } from "@/components/PayButton";
import { PageHero } from "@/components/DarkBand";

export const metadata = { title: "Votre abonnement", robots: { index: false } };

export default async function AbonnementPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const plan = PLAN_BY_ID[(sp.plan as PlanId) ?? "premium"] ?? PLAN_BY_ID.premium;
  const promo = activePromo();
  const annual = Boolean(sp.cycle === "annuel" && plan.yearly);
  const free = plan.monthly === 0;
  const normal = annual ? plan.yearly! : plan.monthly;
  const reduced = plan.id !== "premium" ? null : promoPrice(promo, annual ? "annuel" : "mensuel");
  const price = reduced ?? normal;
  const per = annual ? "an" : "mois";

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <PageHero center width="max-w-lg" title="Votre abonnement">
        {promo && plan.id === "premium" && (
          <p className="mx-auto mt-5 w-fit rounded-full bg-white/10 px-4 py-1.5 text-sm text-blush-200 ring-1 ring-white/15">
            {promo.name} jusqu&apos;au {promoEnd(promo)}
          </p>
        )}
      </PageHero>
      <div className="card p-6">
        <div className="label">Votre formule</div>
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-serif text-3xl">{plan.name}</span>
          <span className="text-right">
            {reduced != null && <span className="mr-2 text-ink line-through decoration-orange-500 decoration-[3px]">{eur(normal)}</span>}
            <span className="text-xl font-semibold">{free ? "Gratuit" : `${eur(price)} / ${per}`}</span>
          </span>
        </div>
        {reduced != null && promo && <p className="mt-1 text-right text-xs text-blush-700">Prix réduit {promoKeep(promo)}</p>}
        <ul className="mt-4 space-y-1.5 text-sm">
          {plan.features.map((f) => (
            <li key={f} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-blush-600" />{f}</li>
          ))}
        </ul>
      </div>

      {free ? (
        <Link href="/routine" className="btn-primary w-full py-3.5!">Créer ma routine</Link>
      ) : (
        <>
          {plan.yearly && (
            <div className="flex rounded-full bg-stone-100 p-1 text-sm">
              <Link href={`/abonnement?plan=${plan.id}&cycle=mensuel`} className={`flex-1 rounded-full px-3 py-2 text-center ${!annual ? "bg-white font-medium shadow-sm" : "text-stone-600"}`}>
                Mensuel
              </Link>
              <Link href={`/abonnement?plan=${plan.id}&cycle=annuel`} className={`flex-1 rounded-full px-3 py-2 text-center ${annual ? "bg-white font-medium shadow-sm" : "text-stone-600"}`}>
                Annuel · {Math.round((1 - plan.yearly / (plan.monthly * 12)) * 100)} % d&apos;économie
              </Link>
            </div>
          )}
          <PayButton plan="premium" cycle={annual ? "annuel" : "mensuel"} label={`Payer ${eur(price)} par ${per}`} />
        </>
      )}
      <p className="text-center text-xs text-stone-500">Sans engagement · résiliable à tout moment depuis Mon compte</p>
    </div>
  );
}
