"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PLAN_BY_ID } from "@/lib/plans";
import { eur } from "@/lib/pricing";
import { activePromo, promoEnd, promoPrice, type Promo } from "@/lib/promo";
import { useAccount } from "./AccountProvider";

/** Bandeau fin en haut de page pendant une offre (caché aux abonnées). */
export function PromoBanner() {
  const account = useAccount();
  const [promo, setPromo] = useState<Promo | null>(null);
  useEffect(() => setPromo(activePromo()), []);
  const price = promoPrice(promo, "mensuel");
  if (!promo || price == null || account.plan !== "gratuit") return null;
  return (
    <Link href="/tarifs" className="block bg-noir px-4 py-2 text-center text-[13px] text-white/90 hover:text-white">
      <span className="font-medium text-white">{promo.name}</span> · Premium à {eur(price)} au lieu de{" "}
      <s className="opacity-70">{eur(PLAN_BY_ID.premium.monthly)}</s>
      <span className="max-sm:hidden"> par mois, jusqu&apos;au {promoEnd(promo)}</span>
      <span className="ml-2 underline underline-offset-2 max-sm:hidden">J&apos;en profite</span>
    </Link>
  );
}
