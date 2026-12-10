import Link from "next/link";

/** Petite fiole blanche (même dessin que l'icône d'onglet). */
export function BottleMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="9.3" y="2.6" width="5.4" height="2.4" rx=".7" fill="currentColor" />
      <path
        d="M10.4 5.4h3.2v3.1c2.3.9 3.9 3 3.9 5.5v3.4a3 3 0 0 1-3 3H9.5a3 3 0 0 1-3-3V14c0-2.5 1.6-4.6 3.9-5.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M7.4 14.6h9.2v2.8a2.1 2.1 0 0 1-2.1 2.1h-5a2.1 2.1 0 0 1-2.1-2.1z" fill="currentColor" opacity=".9" />
    </svg>
  );
}

/** Logo : pastille avec la fiole + nom. */
export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2" aria-label="Peaussibility, accueil">
      <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-blush-600 text-white shadow-sm transition group-hover:rotate-[-8deg]">
        <BottleMark className="h-5 w-5" />
      </span>
      <span className="font-serif text-2xl tracking-tight"><span className="logo-peau text-blush-600">Peau</span>ssibility</span>
    </Link>
  );
}
