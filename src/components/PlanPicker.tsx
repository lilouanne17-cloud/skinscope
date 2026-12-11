"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { OFFERS, PLAN_BY_ID, type PlanId } from "@/lib/plans";
import { eur } from "@/lib/pricing";
import { activePromo, promoKeep, promoPrice, type Promo } from "@/lib/promo";

export type Cycle = "mensuel" | "annuel";
type Offer = (typeof OFFERS)[number];

const premium = PLAN_BY_ID.premium;
/** Mois offerts avec l'annuel, par rapport au prix mensuel normal. */
export const MONTHS_FREE = Math.round((premium.monthly * 12 - premium.yearly!) / premium.monthly);

/** Une des trois cartes : Découverte, Premium mensuel, Premium annuel. */
export function OfferCard({
  offer,
  promo,
  href,
  onClick,
  freeLabel = "Faire mon diagnostic gratuit",
}: {
  offer: Offer;
  promo: Promo | null;
  href?: string;
  onClick?: () => void;
  freeLabel?: string;
}) {
  const free = offer.plan === "gratuit";
  const annual = offer.cycle === "annuel" && !free;
  const plan = PLAN_BY_ID[offer.plan];
  const reduced = !free && !annual ? promoPrice(promo, "mensuel") : null;
  const features = free
    ? plan.features
    : annual
      ? ["Tout ce qui est dans Premium, pendant 12 mois", `${MONTHS_FREE} mois offerts par rapport à ${eur(premium.monthly)} par mois`, "Un seul paiement, pas de mauvaise surprise"]
      : plan.features;
  const cta = free ? freeLabel : annual ? "Choisir l'annuel" : "Choisir le mensuel";
  const btn = `${annual ? "btn-primary" : "btn-ghost"} mt-6 w-full py-3!`;

  return (
    <div className={`card relative flex flex-col p-6 ${annual ? "ring-2 ring-blush-500" : ""}`}>
      {annual && (
        <span className="absolute -top-3 left-6 rounded-full bg-ink px-3 py-1 text-xs font-medium text-white">Le plus avantageux</span>
      )}
      {reduced != null && promo && (
        <span className="absolute -top-3 left-6 rounded-full bg-blush-600 px-3 py-1 text-xs font-medium text-white">{promo.name}</span>
      )}
      <div className="font-serif text-2xl">{offer.name}</div>
      <p className="text-sm text-stone-500">{free ? plan.tagline : annual ? "Le meilleur prix, payé une fois par an" : "Sans engagement, résiliable à tout moment"}</p>
      <div className="mt-4 flex items-baseline gap-2">
        {reduced != null && <span className="text-xl text-stone-400 line-through">{eur(plan.monthly)}</span>}
        <span className="font-serif text-5xl tracking-tight">{free ? "0 €" : eur(annual ? plan.yearly! : (reduced ?? plan.monthly))}</span>
        <span className="text-stone-500">{free ? "pour toujours" : annual ? "/ an" : "/ mois"}</span>
      </div>
      {annual && <p className="mt-1 text-sm font-medium text-emerald-700">soit {eur(plan.yearly! / 12)} par mois</p>}
      {reduced != null && promo && <p className="mt-1 text-xs text-blush-700">Prix réduit {promoKeep(promo)}</p>}
      <ul className="mt-5 flex-1 space-y-2 text-sm">
        {features.map((f) => (
          <li key={f} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-600" />{f}</li>
        ))}
      </ul>
      {href ? (
        <Link href={href} className={btn}>{cta}</Link>
      ) : (
        <button onClick={onClick} className={btn}>{cta}</button>
      )}
    </div>
  );
}

/** Les trois offres côte à côte (empilées sur téléphone). */
export function PlanPicker({
  onChoose,
  title = "Choisissez votre formule",
  freeLabel = "Continuer gratuitement",
}: {
  recommended?: PlanId;
  onChoose: (plan: PlanId, cycle: Cycle) => void;
  title?: string;
  freeLabel?: string;
}) {
  const promo = activePromo();
  return (
    <div>
      {title && <h2 className="mb-8 text-center font-serif text-3xl">{title}</h2>}
      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
        {OFFERS.map((o) => (
          <OfferCard key={o.name} offer={o} promo={promo} freeLabel={freeLabel} onClick={() => onChoose(o.plan, o.cycle)} />
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-stone-500">Sans engagement · résiliable à tout moment</p>
    </div>
  );
}
