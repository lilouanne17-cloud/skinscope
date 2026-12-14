"use client";

import { useEffect, useRef, useState } from "react";

type Variant = "peau" | "cheveux";

/* ---------- Un flacon décortiqué : étiquettes d'ingrédients + trois repères ---------- */

// Exemple illustratif (pas un produit précis) : on montre ce que l'analyse repère.
// Couleurs accordées au prune : prune, mauve, lavande, framboise (à surveiller).
const C = {
  prune: { color: "text-blush-700 ring-blush-600/70", dot: "bg-blush-600", line: "border-blush-600/70" },
  mauve: { color: "text-[#8a4a6a] ring-[#b0708f]/80", dot: "bg-[#b0708f]", line: "border-[#b0708f]/80" },
  lavande: { color: "text-[#5e4f86] ring-[#8c7bb0]/80", dot: "bg-[#8c7bb0]", line: "border-[#8c7bb0]/80" },
  alerte: { color: "text-[#9b2f4f] ring-[#c2486b]/80", dot: "bg-[#c2486b]", line: "border-[#c2486b]/80" },
};
type Side = "left" | "right";
const TAGS: Record<Variant, { name: string; kind: string; side: Side; top: string; c: keyof typeof C }[]> = {
  peau: [
    { name: "Niacinamide", kind: "Actif", side: "left", top: "21%", c: "prune" },
    { name: "Céramides", kind: "Barrière", side: "right", top: "31%", c: "mauve" },
    { name: "Glycérine", kind: "Hydratant", side: "right", top: "58%", c: "lavande" },
    { name: "Parfum ajouté", kind: "À surveiller", side: "left", top: "68%", c: "alerte" },
  ],
  cheveux: [
    { name: "Coco-glucoside", kind: "Lavant doux", side: "left", top: "21%", c: "prune" },
    { name: "Kératine", kind: "Protéine", side: "right", top: "31%", c: "mauve" },
    { name: "Beurre de karité", kind: "Nutrition", side: "right", top: "58%", c: "lavande" },
    { name: "Silicone lourd", kind: "À surveiller", side: "left", top: "68%", c: "alerte" },
  ],
};

const BARS: Record<Variant, { label: string; value: number; bar: string }[]> = {
  peau: [
    { label: "Qualité de la composition", value: 82, bar: "from-blush-200 to-blush-600" },
    { label: "Adapté à votre peau", value: 91, bar: "from-[#efc9d9] to-[#b0708f]" },
    { label: "Douceur pour peau sensible", value: 64, bar: "from-[#dcd3ea] to-[#8c7bb0]" },
  ],
  cheveux: [
    { label: "Douceur pour le cuir chevelu", value: 86, bar: "from-blush-200 to-blush-600" },
    { label: "Adapté à vos cheveux", value: 78, bar: "from-[#efc9d9] to-[#b0708f]" },
    { label: "Légèreté pour cheveux fins", value: 52, bar: "from-[#dcd3ea] to-[#8c7bb0]" },
  ],
};

const BUBBLES = [
  [30, 26, 7], [44, 18, 4], [58, 30, 11], [66, 22, 5], [38, 40, 3], [52, 44, 6], [62, 70, 4], [44, 62, 5], [34, 74, 3], [56, 80, 7],
] as const;

export function Decoder({ variant = "peau" }: { variant?: Variant }) {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { rootMargin: "0px 0px -18% 0px" });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={box} className="bleed relative overflow-hidden bg-gradient-to-b from-fond via-blush-50 to-blush-100 px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-xl text-center">
        <p className="label">Ce qu&apos;on lit pour vous</p>
        <h2 className="font-serif text-4xl leading-[1.05] tracking-tight sm:text-6xl">
          Chaque flacon, lu <em className="text-blush-600">ingrédient par ingrédient.</em>
        </h2>
      </div>

      {/* La texture, ses étiquettes et la bande de lecture */}
      <div className="relative mx-auto mt-10 aspect-square w-full max-w-[26rem] sm:mt-14">
        <div className="absolute inset-x-[22%] inset-y-[8%]">
          {/* Gel ambré */}
          <div className="absolute left-0 right-0 top-0 aspect-square rounded-full bg-[radial-gradient(circle_at_36%_30%,#fff6fb_0%,#efcfe0_30%,#c98fb0_70%,#8f5a7c_100%)] shadow-[inset_0_0_30px_rgba(90,40,70,.35),0_30px_60px_-30px_rgba(97,62,87,.6)]">
            {BUBBLES.slice(0, 6).map(([x, y, r], i) => (
              <span key={i} className="absolute rounded-full bg-white/25 ring-1 ring-[#7d5370]/45" style={{ left: `${x}%`, top: `${y}%`, width: r * 2.2, height: r * 2.2 }} />
            ))}
          </div>
          {/* Gel transparent, en dessous */}
          <div className="absolute bottom-0 left-[3%] right-[3%] aspect-square rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(255,255,255,.96)_0%,rgba(248,240,246,.75)_55%,rgba(196,160,186,.55)_100%)] shadow-[inset_0_0_24px_rgba(125,83,112,.28)] ring-1 ring-[#c9a9bf]/70 backdrop-blur-[2px]">
            {BUBBLES.slice(6).map(([x, y, r], i) => (
              <span key={i} className="absolute rounded-full ring-1 ring-[#9c6f8e]/45" style={{ left: `${x}%`, top: `${y - 40}%`, width: r * 2.2, height: r * 2.2 }} />
            ))}
          </div>
          {/* Bande de lecture */}
          <div aria-hidden className="pointer-events-none absolute -inset-x-[40%] top-0 h-[24%] overflow-hidden">
            <div className="scan-sweep h-full w-full bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,.75)_50%,rgba(255,255,255,0)_100%)]" />
          </div>
        </div>

        {TAGS[variant].map((t, i) => (
          <div
            key={t.name}
            className={`absolute flex items-center transition duration-700 ease-out ${t.side === "left" ? "left-0 flex-row" : "right-0 flex-row-reverse"}`}
            style={{ top: t.top, opacity: on ? 1 : 0, transform: on ? "none" : `translateX(${t.side === "left" ? -16 : 16}px)`, transitionDelay: `${250 + i * 180}ms` }}
          >
            <span className={`rounded-full bg-white/90 px-3 py-1.5 text-left shadow-[0_10px_30px_-12px_rgba(60,30,50,.35)] ring-[1.5px] backdrop-blur sm:px-4 sm:py-2 ${C[t.c].color}`}>
              <span className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] opacity-70">{t.kind}</span>
              <span className="block text-sm font-semibold sm:text-base">{t.name}</span>
            </span>
            <span
              className={`w-8 border-t-[1.5px] border-dashed transition-transform duration-700 sm:w-14 ${C[t.c].line} ${t.side === "left" ? "origin-left" : "origin-right"}`}
              style={{ transform: on ? "scaleX(1)" : "scaleX(0)", transitionDelay: `${450 + i * 180}ms` }}
            />
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white ${C[t.c].dot}`} />
          </div>
        ))}
      </div>

      {/* Trois repères */}
      <div className="mx-auto mt-6 max-w-xs space-y-5 sm:mt-10">
        {BARS[variant].map((b, i) => (
          <div key={b.label}>
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-medium text-ink">{b.label}</span>
              <span className="tabular-nums text-stone-500">{on ? b.value : 0} %</span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-stone-300/50">
              <div
                className={`h-full rounded-full bg-gradient-to-r transition-[width] duration-[1400ms] ease-out ${b.bar}`}
                style={{ width: on ? `${b.value}%` : "0%", transitionDelay: `${900 + i * 200}ms` }}
              />
            </div>
          </div>
        ))}
        <p className="pt-2 text-center text-xs leading-relaxed text-stone-500">
          Exemple. Quand vous scannez un produit, ces repères sont calculés à partir de sa vraie liste d&apos;ingrédients.
        </p>
      </div>
    </section>
  );
}

