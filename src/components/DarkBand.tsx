import type { ReactNode } from "react";

/** Bande noire pleine largeur sous l'en-tête, dans le style de l'accueil. `full` = occupe l'écran (étapes d'un assistant). */
export function DarkBand({ full, width = "max-w-3xl", children }: { full?: boolean; width?: string; children: ReactNode }) {
  return (
    <div
      className={`bleed grain relative isolate -mt-8 overflow-hidden bg-noir px-4 text-white ${
        full ? "min-h-[calc(100dvh-7rem)] pb-16 pt-8 sm:pt-12" : "pb-12 pt-8 sm:pb-16 sm:pt-12"
      }`}
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_45%_at_50%_100%,rgba(239,210,229,.16)_0%,rgba(58,37,51,0)_70%)]" />
      <div className={`mx-auto ${width}`}>{children}</div>
    </div>
  );
}

/** Haut de page noir : titre, phrase d'introduction, et ce qu'on veut en dessous (recherche, boutons…). */
export function PageHero({
  title,
  text,
  center,
  width = "max-w-6xl",
  children,
  top,
}: {
  top?: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  center?: boolean;
  width?: string;
  children?: ReactNode;
}) {
  return (
    <DarkBand width={width}>
      <div className={center ? "text-center" : ""}>
        {top && <div className="fade-up mb-6">{top}</div>}
        <h1 className="fade-up font-serif text-[2.4rem] leading-[1.05] tracking-tight sm:text-6xl">{title}</h1>
        {text && <p className={`fade-up mt-3 max-w-xl text-white/60 [animation-delay:.08s] ${center ? "mx-auto" : ""}`}>{text}</p>}
        {children}
      </div>
    </DarkBand>
  );
}
