"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { TrustStrip } from "./MadeInFrance";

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
      { href: "/routine", label: "Ma routine peau" },
      { href: "/routine/cheveux", label: "Ma routine cheveux" },
      { href: "/suivi", label: "Mon suivi" },
      { href: "/profil", label: "Mon profil peau" },
    ],
  },
  {
    title: "Peaussibility",
    links: [
      { href: "/", label: "Faire mon diagnostic" },
      { href: "/tarifs", label: "Abonnement" },
      { href: "/confidentialite", label: "Confidentialité" },
    ],
  },
];

export function Footer() {
  const path = usePathname();
  // Accueil et questionnaire : pas de distraction.
  if (path === "/") return null;
  return (
    <footer className="dark-header mt-20 bg-noir text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-white/55">
            Les ingrédients de vos soins expliqués simplement, et une routine adaptée à votre peau comme à votre budget.
          </p>
        </div>
        {COLS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <div className="label text-white/40!">{c.title}</div>
            <ul className="space-y-0.5 text-sm">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`inline-block py-1.5 hover:text-white ${path === l.href ? "font-medium text-white" : "text-white/65"}`}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10 px-4 py-5">
        <TrustStrip dark />
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-white/45">
          © {new Date().getFullYear()} Peaussibility · Photos et listes d&apos;ingrédients :{" "}
          <a href="https://world.openbeautyfacts.org" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
            Open Beauty Facts
          </a>{" "}
          (licences CC BY-SA et ODbL). Prix publics indicatifs. Les analyses sont informatives et ne remplacent pas l&apos;avis d&apos;un
          dermatologue. Peaussibility n&apos;est lié à aucune des marques citées.
        </p>
      </div>
    </footer>
  );
}
