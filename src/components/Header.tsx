"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProfile } from "./ProfileProvider";
import { SKIN_TYPES } from "@/lib/labels";

const NAV = [
  { href: "/produits", label: "Produits" },
  { href: "/ingredients", label: "Ingrédients" },
  { href: "/analyser", label: "Analyser une compo" },
  { href: "/routine", label: "Routine & budget" },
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
        <Link href="/decouvrir" className="text-sm text-stone-500 hover:text-ink">Passer →</Link>
      </header>
    );
  }
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200/70 bg-blush-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="font-serif text-2xl tracking-tight">
          Skin<span className="text-blush-600">Scope</span>
        </Link>
        <nav className="flex flex-1 flex-wrap gap-1 text-sm">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-3 py-1.5 transition ${
                path.startsWith(n.href) ? "bg-white font-medium shadow-sm" : "text-stone-600 hover:text-ink"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/profil" className={isSet ? "btn-ghost py-1.5!" : "btn-primary py-1.5!"}>
          {isSet ? `Peau ${SKIN_TYPES[profile.skinType!].toLowerCase()}` : "Mon profil peau"}
        </Link>
      </div>
    </header>
  );
}
