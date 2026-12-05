"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

const COLS = [
  {
    title: "Explorer",
    links: [
      { href: "/produits", label: "Trouver un produit" },
      { href: "/ingredients", label: "Les ingrédients" },
      { href: "/analyser", label: "Scanner & analyser" },
    ],
  },
  {
    title: "Mes outils",
    links: [
      { href: "/routine", label: "Créer ma routine" },
      { href: "/associer", label: "Associer mes produits" },
      { href: "/suivi", label: "Mon suivi" },
      { href: "/profil", label: "Mon profil peau" },
    ],
  },
  {
    title: "SkinScope",
    links: [
      { href: "/", label: "Faire mon diagnostic" },
      { href: "/tarifs", label: "Abonnements" },
      { href: "/confidentialite", label: "Confidentialité" },
    ],
  },
];

export function Footer() {
  const path = usePathname();
  // Accueil et questionnaire : pas de distraction.
  if (path === "/") return null;
  return (
    <footer className="mt-16 border-t border-stone-200/80 bg-white/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-stone-600">
            Les ingrédients de vos soins expliqués simplement, et une routine adaptée à votre peau comme à votre budget.
          </p>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <div className="label">{c.title}</div>
            <ul className="space-y-0.5 text-sm">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`inline-block py-1.5 hover:text-blush-700 ${path === l.href ? "font-medium text-ink" : "text-stone-600"}`}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-stone-200/80">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-stone-500">
          © {new Date().getFullYear()} SkinScope · Données de démonstration (marques fictives). Les analyses sont informatives et ne remplacent
          pas l&apos;avis d&apos;un dermatologue.
        </p>
      </div>
    </footer>
  );
}
