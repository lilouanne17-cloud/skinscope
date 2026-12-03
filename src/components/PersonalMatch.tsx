"use client";

import Link from "next/link";
import { PRODUCT_BY_SLUG } from "@/data/products";
import { analyzeProduct } from "@/lib/analyze";
import { CONCERNS, SKIN_TYPES } from "@/lib/labels";
import { matchScore } from "@/lib/match";
import { useProfile } from "./ProfileProvider";
import { scoreColor } from "./ui";

export function PersonalMatch({ slug }: { slug: string }) {
  const { profile, isSet } = useProfile();
  const p = PRODUCT_BY_SLUG.get(slug)!;
  if (!isSet) {
    return (
      <Link href="/profil" className="block rounded-xl bg-blush-100 p-3 text-sm text-blush-700 hover:bg-blush-200">
        Renseignez votre profil peau pour voir si ce produit vous convient.
      </Link>
    );
  }
  const a = analyzeProduct(p);
  const m = matchScore(p, profile);
  const covered = profile.concerns.filter((c) => a.concerns.includes(c));
  const overBudget = profile.maxPrice != null && p.price > profile.maxPrice;
  return (
    <div className="rounded-xl bg-blush-100 p-3 text-sm">
      <div className="flex items-center justify-between">
        <span>Pour votre peau {SKIN_TYPES[profile.skinType!].toLowerCase()}</span>
        <span className={`text-lg font-semibold ${scoreColor(m).text}`}>{m}%</span>
      </div>
      {covered.length > 0 && <p className="mt-1 text-xs text-stone-600">Cible : {covered.map((c) => CONCERNS[c]).join(", ")}</p>}
      {profile.pregnant && a.pregnancy !== "ok" && <p className="mt-1 text-xs font-medium text-rose-700">Attention : contient un ingrédient déconseillé/à surveiller pendant la grossesse.</p>}
      {overBudget && <p className="mt-1 text-xs font-medium text-amber-700">Au-dessus de votre budget ({profile.maxPrice} € max).</p>}
    </div>
  );
}
