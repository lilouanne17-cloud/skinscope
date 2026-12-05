import Link from "next/link";

/** Logo : pastille « S » (même dessin que l'icône d'onglet) + nom. */
export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2" aria-label="SkinScope, accueil">
      <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-blush-600 font-serif text-lg leading-none text-white shadow-sm transition group-hover:rotate-[-6deg]">
        S
      </span>
      <span className="font-serif text-2xl tracking-tight">
        Skin<span className="text-blush-600">Scope</span>
      </span>
    </Link>
  );
}
