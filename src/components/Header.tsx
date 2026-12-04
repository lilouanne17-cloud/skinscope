"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProfile } from "./ProfileProvider";
import { SKIN_TYPES } from "@/lib/labels";

const NAV = [
  { href: "/produits", label: "Trouver un produit" },
  { href: "/routine", label: "Créer ma routine" },
  { href: "/ingredients", label: "Les ingrédients" },
  { href: "/analyser", label: "Scanner & analyser" },
  { href: "/associer", label: "Associer mes produits" },
  { href: "/suivi", label: "Mon suivi" },
  { href: "/tarifs", label: "Abonnements" },
];

export function Header() {
  const path = usePathname();
  const { profile, isSet } = useProfile();
  if (path === "/") {
    // Pendant le questionnaire : en-tête minimal pour ne pas distraire.
    return (
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-serif text-2xl tracking-tight">
          Skin<span className="text-blush-600">Scope</span>
        </Link>
        <Link href="/decouvrir" className="-mr-2 px-2 py-3 text-sm text-stone-500 hover:text-ink">Passer</Link>
      </header>
    );
  }
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200/70 bg-blush-50/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between gap-4 pt-3">
          <Link href="/" className="font-serif text-2xl tracking-tight">
            Skin<span className="text-blush-600">Scope</span>
          </Link>
          <Link href="/profil" className={isSet ? "btn-ghost py-1.5!" : "btn-primary py-1.5!"}>
            {isSet ? `Peau ${SKIN_TYPES[profile.skinType!].toLowerCase()}` : "Mon profil peau"}
          </Link>
        </div>
        <nav className="-mx-4 flex gap-1 overflow-x-auto px-4 py-2 text-sm [scrollbar-width:none]">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 transition ${
                path.startsWith(n.href) ? "bg-white font-medium shadow-sm" : "text-stone-600 hover:text-ink"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
