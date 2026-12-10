import type { ReactNode } from "react";

/** Bande noire pleine largeur sous l'en-tête, dans le style de l'accueil. `full` = occupe l'écran (étapes d'un assistant). */
export function DarkBand({ full, children }: { full?: boolean; children: ReactNode }) {
  return (
    <div
      className={`bleed grain relative isolate -mt-8 overflow-hidden bg-noir px-4 text-white ${
        full ? "min-h-[calc(100dvh-7rem)] pb-16 pt-8 sm:pt-12" : "pb-12 pt-8 sm:pb-16 sm:pt-12"
      }`}
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_45%_at_50%_100%,rgba(245,207,197,.16)_0%,rgba(17,17,17,0)_70%)]" />
      <div className="mx-auto max-w-3xl">{children}</div>
    </div>
  );
}
