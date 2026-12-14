"use client";

import { ArrowRight, Check, Moon } from "lucide-react";
import { PLAN_BY_ID } from "@/lib/plans";
import { activePromo, promoEnd, promoKeep, promoPrice, type Promo } from "@/lib/promo";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { INGREDIENTS } from "@/data/ingredients";
import { PRODUCT_BY_SLUG, PRODUCTS } from "@/data/products";
import { analyzeProduct } from "@/lib/analyze";
import { RATINGS } from "@/lib/labels";
import { alternativesForProduct } from "@/lib/match";
import { eur, pricePer100ml } from "@/lib/pricing";
import type { Product } from "@/lib/types";
import { ProductVisual } from "./ProductVisual";
import { ProductCarousel3D } from "./ProductCarousel3D";
import { TrustStrip } from "./MadeInFrance";
import { scoreColor } from "./ui";

const P = (s: string) => PRODUCT_BY_SLUG.get(s)!;

// Mise en scène du haut de page : 5 vraies photos posées en éventail
const STAGE = [
  { p: P("neutrogena-hydro-boost"), x: -40, y: 12, r: -12, depth: 0.5, delay: -1.5 },
  { p: P("cerave-creme-hydratante"), x: -20, y: 4, r: -6, depth: 0.8, delay: -3 },
  { p: P("vichy-mineral-89"), x: 0, y: 0, r: 0, depth: 1.2, delay: 0 },
  { p: P("clinique-moisture-surge"), x: 20, y: 4, r: 6, depth: 0.8, delay: -4.5 },
  { p: P("garnier-vitamine-c-serum"), x: 40, y: 12, r: 12, depth: 0.5, delay: -2.2 },
];

const SCORED = PRODUCTS.map((p) => ({ p, score: analyzeProduct(p).score }));
const TOP = [...SCORED].sort((a, b) => b.score - a.score);
// Le catalogue en bandeau : les mieux notés, catégories variées
const STRIP = (() => {
  const seen = new Map<string, number>();
  return TOP.filter(({ p }) => {
    const n = seen.get(p.category) ?? 0;
    seen.set(p.category, n + 1);
    return n < 1;
  }).slice(0, 9);
})();
const CAROUSEL = STRIP.slice(0, 6).map(({ p, score }) => ({ product: p, score }));
const DUPE = PRODUCTS.map((p) => ({ p, alt: alternativesForProduct(p)[0] }))
  .filter((x) => x.alt)
  .sort((x, y) => y.alt.savingPct * y.alt.similarity - x.alt.savingPct * x.alt.similarity)[0];
const DECODED = P("aroma-zone-niacinamide");
const DECODED_ANALYSIS = analyzeProduct(DECODED);
const DECODED_SCORE = DECODED_ANALYSIS.score;
const MARQUEE = INGREDIENTS.filter((i) => i.active && (i.rating === "excellent" || i.rating === "bon"))
  .map((i) => i.name.replace(/\s*\(.*\)/, ""))
  .slice(0, 16);

const STEPS = [
  {
    k: "Diagnostic",
    title: "Quelques questions, deux minutes.",
    text: "Votre peau en fin de journée, ce qui vous gêne, ce que vous voulez dépenser. Pas de compte à créer pour commencer.",
  },
  {
    k: "Décodage",
    title: "Chaque ingrédient, expliqué.",
    text: "On lit la liste INCI à votre place : ce qui agit, ce qui peut irriter ou boucher les pores, et ce qui ne sert qu'au parfum.",
  },
  {
    k: "Budget",
    title: "La même efficacité, souvent moins cher.",
    text: "Pour chaque produit, on cherche des formules aux actifs proches et on compare le prix au 100 ml. Votre routine respecte le budget que vous fixez.",
  },
];

export function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <div className="pb-6">
      <Hero onStart={onStart} />
      <Marquee />
      <Decoder />
      <Story />
      <Offer onStart={onStart} />
      <Catalogue />
      <Figures />
      <FinalCta onStart={onStart} />
      <div className="mt-10">
        <TrustStrip />
      </div>
      <p className="mt-6 text-center text-xs text-stone-500">
        Photos et listes d&apos;ingrédients :{" "}
        <a href="https://world.openbeautyfacts.org" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Open Beauty Facts</a>{" "}
        (CC BY-SA). Prix publics indicatifs. Peaussibility n&apos;est lié à aucune des marques citées.
      </p>
    </div>
  );
}

/* ---------- Haut de page ---------- */

const TITLE: [string, boolean][] = [
  ["Fini", false], ["de", false], ["perdre", false], ["du", false], ["temps", false],
  ["avec", true], ["les", true], ["mauvais", true], ["produits.", true],
];

// Position de chaque photo dans la scène 3D (x en %, z en px, angle en degrés)
const SCENE = [
  { x: -78, z: -140, ry: 26, y: 16 },
  { x: -40, z: -30, ry: 14, y: 6 },
  { x: 0, z: 90, ry: 0, y: 0 },
  { x: 40, z: -30, ry: -14, y: 6 },
  { x: 78, z: -140, ry: -26, y: 16 },
];

function Hero({ onStart }: { onStart: () => void }) {
  const scene = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  // La scène pivote : avec la souris sur ordinateur, au défilement et doucement toute seule sur téléphone.
  useEffect(() => {
    const el = scene.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    const box = hero.current!;
    const text = copy.current!;
    let touchedAt = -1e9;
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth - 0.5;
      target.y = e.clientY / window.innerHeight - 0.5;
      if (e.pointerType !== "mouse") touchedAt = performance.now();
      // Lumière qui suit le doigt, et reflet sur les touches
      const r = box.getBoundingClientRect();
      box.style.setProperty("--lx", `${e.clientX - r.left}px`);
      box.style.setProperty("--ly", `${e.clientY - r.top}px`);
      box.querySelectorAll<HTMLElement>(".glow-btn").forEach((b) => {
        const q = b.getBoundingClientRect();
        b.style.setProperty("--bx", `${e.clientX - q.left}px`);
        b.style.setProperty("--by", `${e.clientY - q.top}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    const t0 = performance.now();
    const loop = (t: number) => {
      const scroll = Math.min(window.scrollY / 600, 1);
      // Sur téléphone : léger balancement, ou le doigt prend la main pendant 2 s après un toucher
      const follow = fine || t - touchedAt < 2000;
      const sway = Math.sin((t - t0) / 2600) * 0.45;
      cur.x += ((follow ? target.x : sway) - cur.x) * 0.06;
      cur.y += ((follow ? target.y : Math.cos((t - t0) / 3400) * 0.2) - cur.y) * 0.06;
      el.style.transform = `rotateX(${8 + cur.y * -10 + scroll * 14}deg) rotateY(${cur.x * 22}deg) translateY(${scroll * -30}px)`;
      text.style.transform = `rotateX(${cur.y * -7}deg) rotateY(${cur.x * 10}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
    };
  }, []);

  return (
    <section className="bleed -mt-8">
      <div ref={hero} className="hero-3d grain relative isolate overflow-hidden bg-noir pt-16 text-white">
        {/* Lumière douce qui suit le doigt ou la souris, et deux halos qui dérivent */}
        <div aria-hidden className="hero-light absolute inset-0 -z-10" />
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <div className="drift-a absolute -left-[20%] top-[-15%] h-[70%] w-[70%] rounded-full bg-[radial-gradient(circle,rgba(239,210,229,.16)_0%,rgba(239,210,229,0)_65%)] blur-2xl" />
          <div className="drift-b absolute -right-[25%] top-[10%] h-[70%] w-[70%] rounded-full bg-[radial-gradient(circle,rgba(156,111,142,.35)_0%,rgba(156,111,142,0)_65%)] blur-2xl" />
        </div>

        <div className="mx-auto max-w-6xl px-5 pt-12 text-center [perspective:900px] sm:pt-20">
          <div ref={copy} className="[transform-style:preserve-3d]">
            <p className="fade-up text-[0.8rem] font-medium uppercase tracking-[0.18em] text-blush-300 sm:text-sm">
              Une routine pour votre peau, vos cheveux et votre budget
            </p>
            <h1 className="hero-title mx-auto mt-5 max-w-4xl font-serif text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[5.2rem]">
              {TITLE.map(([w, em], i) => (
                <span key={i}>
                  <span className="rise-word">
                    <span className={em ? "italic text-blush-300" : ""} style={{ animationDelay: `${0.1 + i * 0.06}s` }}>{w}</span>
                  </span>{" "}
                </span>
              ))}
            </h1>
            <div className="hero-ctas fade-up mt-10 flex flex-col items-center justify-center gap-4 [animation-delay:.6s] sm:flex-row">
              <button onClick={onStart} className="glow-btn glow-main btn group w-full px-7! py-4! text-base! sm:w-auto">
                Commencer mon diagnostic
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </button>
              <Link href="/produits" className="glow-btn glow-alt btn w-full px-6! py-4! text-base! sm:w-auto">
                Explorer le site
              </Link>
            </div>
            <p className="fade-up mt-5 text-sm text-white/65 [animation-delay:.7s]">Gratuit · 2 minutes · Sans inscription</p>
          </div>
        </div>

        {/* Les produits dans une vraie scène 3D */}
        <div className="relative mx-auto mt-10 h-[310px] max-w-4xl sm:mt-8 sm:h-[420px]" style={{ perspective: "1100px" }}>
          {/* Tache de couleur sur laquelle les produits sont posés */}
          <div aria-hidden className="tache absolute left-1/2 top-[54%] aspect-[1.4] w-[112%] -translate-x-1/2 -translate-y-1/2 sm:w-[78%]" />
          <div aria-hidden className="absolute bottom-6 left-1/2 h-10 w-[70%] -translate-x-1/2 rounded-[50%] bg-black/35 blur-2xl sm:bottom-10" />
          <div ref={scene} className="absolute inset-0" style={{ transformStyle: "preserve-3d", transform: "rotateX(8deg)" }}>
            {STAGE.map(({ p, delay }, i) => {
              const s = SCENE[i];
              return (
                <Link
                  key={p.slug}
                  href={`/produits/${p.slug}`}
                  aria-label={p.name}
                  className="group absolute left-1/2 top-6 w-[36%] [--spread:1.15%] sm:top-10 sm:w-[21%] sm:[--spread:2%]"
                  style={{ transform: `translateX(calc(-50% + ${s.x} * var(--spread))) translate3d(0, ${s.y}%, ${s.z}px) rotateY(${s.ry}deg)` }}
                >
                  <div className="float" style={{ animationDelay: `${delay}s`, animationDuration: "7s" }}>
                    <div className="rounded-[1.3rem] bg-white p-1.5 shadow-[0_40px_60px_-24px_rgba(20,8,16,.6)] ring-1 ring-black/5 transition duration-500 group-hover:-translate-y-3">
                      <ProductVisual
                        category={p.category}
                        brand={p.brand}
                        image={p.image}
                        sizes="(min-width: 640px) 240px, 160px"
                        className="aspect-[4/5] w-full rounded-[1rem]!"
                      />
                      <div className="px-2 pb-1 pt-2 text-left text-ink">
                        <div className="truncate text-[10px] uppercase tracking-wide text-stone-500 sm:text-[11px]">{p.brand}</div>
                        <div className="truncate text-xs font-medium sm:text-sm">{eur(p.price)}</div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}

            {/* Étiquettes devant les produits (plus près, donc bougent plus) */}
            <Tag className="left-[7%] top-[8%] max-sm:hidden lg:left-[-6%] lg:top-[22%]" z={110}>
              <ScoreRing score={DECODED_SCORE} />
              <div className="text-left">
                <div className="text-xs text-stone-500">Composition</div>
                <div className="text-sm font-medium">{DECODED.brand} · Sérum niacinamide</div>
              </div>
            </Tag>
            {DUPE && (
              <Tag className="bottom-[6%] right-[3%] sm:bottom-auto sm:right-[3%] sm:top-[4%] lg:right-[-2%] lg:top-[12%]" z={70}>
                <div className="text-left">
                  <div className="text-[11px] text-stone-500 sm:text-xs">Alternative trouvée</div>
                  <div className="text-sm font-semibold text-emerald-700">−{DUPE.alt.savingPct} % au 100 ml</div>
                </div>
              </Tag>
            )}
            <Tag className="bottom-[14%] left-[4%] max-lg:hidden" z={90}>
              <div className="text-left">
                <div className="text-xs text-stone-500">Compatibilité</div>
                <div className="text-sm font-medium">Niacinamide + BHA · Bonne association</div>
              </div>
            </Tag>
          </div>
        </div>
      </div>
    </section>
  );
}

function Tag({ children, className = "", z }: { children: ReactNode; className?: string; z: number }) {
  return (
    <div className={`absolute ${className}`} style={{ transform: `translateZ(${z}px)` }}>
      <div className="float flex items-center gap-3 rounded-2xl bg-white/95 p-2.5 pr-4 text-ink shadow-[0_20px_40px_-15px_rgba(90,60,40,.35)] ring-1 ring-black/5 sm:p-3 sm:pr-4" style={{ animationDuration: "8s", animationDelay: `${-z / 60}s` }}>
        {children}
      </div>
    </div>
  );
}

/* ---------- Bandeau d'ingrédients ---------- */

function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {MARQUEE.map((n) => (
        <span key={n} className="flex items-center gap-8 whitespace-nowrap">
          <span className="font-serif text-2xl italic text-ink/80 sm:text-3xl">{n}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-blush-500" />
        </span>
      ))}
    </div>
  );
  return (
    <section aria-label="Quelques ingrédients décodés" className="bleed group mt-10 overflow-hidden border-y border-stone-200/80 bg-white/60 py-5">
      <div className="marquee flex w-max group-hover:[animation-play-state:paused]">
        {row}
        <div aria-hidden className="flex">{row}</div>
      </div>
    </section>
  );
}

/* ---------- Un flacon décortiqué : étiquettes d'ingrédients + trois repères ---------- */

// Exemple illustratif (pas un produit précis) : on montre ce que l'analyse repère.
const DECODER_TAGS = [
  { name: "Niacinamide", kind: "Actif", side: "left", top: "21%", color: "text-emerald-700 ring-emerald-500/70", dot: "bg-emerald-500", line: "border-emerald-500/70" },
  { name: "Céramides", kind: "Barrière", side: "right", top: "31%", color: "text-amber-700 ring-amber-500/70", dot: "bg-amber-500", line: "border-amber-500/70" },
  { name: "Glycérine", kind: "Hydratant", side: "right", top: "58%", color: "text-sky-700 ring-sky-500/70", dot: "bg-sky-500", line: "border-sky-500/70" },
  { name: "Parfum ajouté", kind: "À surveiller", side: "left", top: "68%", color: "text-rose-700 ring-rose-500/70", dot: "bg-rose-500", line: "border-rose-500/70" },
] as const;

const DECODER_BARS = [
  { label: "Qualité de la composition", value: 82, bar: "from-emerald-300 to-emerald-500" },
  { label: "Adapté à votre peau", value: 91, bar: "from-blush-200 to-blush-500" },
  { label: "Douceur pour peau sensible", value: 64, bar: "from-amber-200 to-amber-500" },
];

const BUBBLES = [
  [30, 26, 7], [44, 18, 4], [58, 30, 11], [66, 22, 5], [38, 40, 3], [52, 44, 6], [62, 70, 4], [44, 62, 5], [34, 74, 3], [56, 80, 7],
] as const;

function Decoder() {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { rootMargin: "0px 0px -18% 0px" });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={box} className="bleed relative mt-0 overflow-hidden bg-gradient-to-b from-fond via-blush-50 to-blush-100 px-4 py-20 sm:py-28">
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
          <div className="absolute left-0 right-0 top-0 aspect-square rounded-full bg-[radial-gradient(circle_at_36%_30%,#fffaf0_0%,#f6dfa6_30%,#e2b45e_70%,#c18a37_100%)] shadow-[inset_0_0_30px_rgba(120,70,10,.35),0_30px_60px_-30px_rgba(150,100,40,.6)]">
            {BUBBLES.slice(0, 6).map(([x, y, r], i) => (
              <span key={i} className="absolute rounded-full bg-white/25 ring-1 ring-[#a8742a]/50" style={{ left: `${x}%`, top: `${y}%`, width: r * 2.2, height: r * 2.2 }} />
            ))}
          </div>
          {/* Gel transparent, en dessous */}
          <div className="absolute bottom-0 left-[3%] right-[3%] aspect-square rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(255,255,255,.96)_0%,rgba(250,242,233,.75)_55%,rgba(214,186,150,.6)_100%)] shadow-[inset_0_0_24px_rgba(160,120,70,.3)] ring-1 ring-[#d6b78a]/60 backdrop-blur-[2px]">
            {BUBBLES.slice(6).map(([x, y, r], i) => (
              <span key={i} className="absolute rounded-full ring-1 ring-[#b99566]/50" style={{ left: `${x}%`, top: `${y - 40}%`, width: r * 2.2, height: r * 2.2 }} />
            ))}
          </div>
          {/* Bande de lecture */}
          <div aria-hidden className="pointer-events-none absolute -inset-x-[40%] top-0 h-[24%] overflow-hidden">
            <div className="scan-sweep h-full w-full bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,.75)_50%,rgba(255,255,255,0)_100%)]" />
          </div>
        </div>

        {DECODER_TAGS.map((t, i) => (
          <div
            key={t.name}
            className={`absolute flex items-center transition duration-700 ease-out ${t.side === "left" ? "left-0 flex-row" : "right-0 flex-row-reverse"}`}
            style={{ top: t.top, opacity: on ? 1 : 0, transform: on ? "none" : `translateX(${t.side === "left" ? -16 : 16}px)`, transitionDelay: `${250 + i * 180}ms` }}
          >
            <span className={`rounded-full bg-white/90 px-3 py-1.5 text-left shadow-[0_10px_30px_-12px_rgba(60,40,20,.35)] ring-[1.5px] backdrop-blur sm:px-4 sm:py-2 ${t.color}`}>
              <span className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] opacity-70">{t.kind}</span>
              <span className="block text-sm font-semibold sm:text-base">{t.name}</span>
            </span>
            <span
              className={`w-8 border-t-[1.5px] border-dashed transition-transform duration-700 sm:w-14 ${t.line} ${t.side === "left" ? "origin-left" : "origin-right"}`}
              style={{ transform: on ? "scaleX(1)" : "scaleX(0)", transitionDelay: `${450 + i * 180}ms` }}
            />
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white ${t.dot}`} />
          </div>
        ))}
      </div>

      {/* Trois repères */}
      <div className="mx-auto mt-6 max-w-xs space-y-5 sm:mt-10">
        {DECODER_BARS.map((b, i) => (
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
          Exemple. Sur chaque fiche, ces repères sont calculés à partir de la vraie liste d&apos;ingrédients du produit.
        </p>
      </div>
    </section>
  );
}

/* ---------- Comment ça marche : le visuel change pendant le défilement ---------- */

function Story() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="mt-24 sm:mt-32">
      <Reveal>
        <p className="label">Comment ça marche</p>
        <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
          De la question à la routine, <em className="text-blush-600">sans jargon.</em>
        </h2>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
        <div className="hidden md:block">
          <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-br from-white to-blush-100 shadow-[0_30px_80px_-40px_rgba(97,62,87,.45)] ring-1 ring-blush-200/60">
            {[<VisualQuiz key="q" />, <VisualDecode key="d" />, <VisualBudget key="b" />].map((v, i) => (
              <div
                key={i}
                className="absolute inset-0 flex items-center justify-center p-8 transition duration-700 ease-out"
                style={{ opacity: active === i ? 1 : 0, transform: active === i ? "none" : `translateY(${i < active ? -24 : 24}px) scale(.97)` }}
                aria-hidden={active !== i}
              >
                {v}
              </div>
            ))}
            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-1.5">
              {STEPS.map((s, i) => (
                <span key={s.k} className={`h-1 rounded-full transition-all duration-500 ${active === i ? "w-8 bg-ink" : "w-3 bg-stone-300"}`} />
              ))}
            </div>
          </div>
        </div>

        <div>
          {STEPS.map((s, i) => (
            <div
              key={s.k}
              data-i={i}
              ref={(el) => void (refs.current[i] = el)}
              className="flex min-h-0 flex-col justify-center py-6 md:min-h-[78vh] md:py-0"
            >
              <Reveal>
                <div className="flex items-center gap-3 text-sm font-medium text-blush-700">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blush-100 font-serif text-base">{i + 1}</span>
                  {s.k}
                </div>
                <h3 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">{s.title}</h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-stone-600">{s.text}</p>
                <div className="mt-8 aspect-[4/5] max-w-sm overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-white to-blush-100 p-6 ring-1 ring-blush-200/60 md:hidden">
                  <div className="flex h-full items-center justify-center">{[<VisualQuiz key="q" />, <VisualDecode key="d" />, <VisualBudget key="b" />][i]}</div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VisualQuiz() {
  const opts = ["Elle brille sur la zone T", "Elle tiraille", "Elle brille partout", "Rien de particulier"];
  return (
    <div className="w-full max-w-sm">
      <div className="h-1.5 overflow-hidden rounded-full bg-white">
        <div className="h-full w-[43%] rounded-full bg-blush-600" />
      </div>
      <p className="mt-2 text-xs text-stone-500">Question 3</p>
      <p className="mt-5 font-serif text-2xl leading-snug">Comment est votre peau en fin de journée ?</p>
      <div className="mt-5 space-y-2.5">
        {opts.map((o, i) => (
          <div
            key={o}
            className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm shadow-sm ring-1 ${i === 0 ? "bg-ink text-white ring-ink" : "bg-white text-stone-700 ring-stone-200"}`}
          >
            {o}
            <span className={`h-4 w-4 rounded-full border-2 ${i === 0 ? "border-white bg-blush-500" : "border-stone-300"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

function VisualDecode() {
  const rows = DECODED_ANALYSIS.items
    .filter((it) => it.ingredient)
    .slice(0, 4)
    .map((it) => ({ n: it.ingredient!.name, t: it.ingredient!.functions.slice(0, 2).join(", "), c: RATINGS[it.ingredient!.rating].dot }));
  return (
    <div className="w-full max-w-sm">
      <div className="flex items-center gap-4">
        <ProductVisual category={DECODED.category} brand={DECODED.brand} image={DECODED.image} className="h-24 w-24 shrink-0 rounded-2xl!" />
        <div className="min-w-0">
          <div className="text-xs uppercase tracking-wide text-stone-500">{DECODED.brand}</div>
          <div className="font-medium leading-tight">{DECODED.name}</div>
          <div className="mt-2 flex items-center gap-2">
            <ScoreRing score={DECODED_SCORE} />
            <span className="text-sm text-stone-600">sur 100</span>
          </div>
        </div>
      </div>
      <ul className="mt-6 space-y-2">
        {rows.map((r) => (
          <li key={r.n} className="flex items-start gap-3 rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-stone-200">
            <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${r.c}`} />
            <div>
              <div className="text-sm font-medium">{r.n}</div>
              <div className="text-xs text-stone-500">{r.t}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function VisualBudget() {
  if (!DUPE) return null;
  const pair: [Product, string][] = [
    [DUPE.p, "L'original"],
    [DUPE.alt.product, "L'alternative"],
  ];
  return (
    <div className="w-full max-w-sm">
      <div className="grid grid-cols-2 gap-3">
        {pair.map(([p, k], i) => (
          <div key={p.slug} className={`rounded-2xl bg-white p-3 shadow-sm ring-1 ${i ? "ring-emerald-300" : "ring-stone-200"}`}>
            <div className="text-xs text-stone-500">{k}</div>
            <ProductVisual category={p.category} brand={p.brand} image={p.image} className="mt-2 aspect-square w-full rounded-xl!" sizes="200px" />
            <div className="mt-2 truncate text-xs uppercase tracking-wide text-stone-500">{p.brand}</div>
            <div className="text-xl font-semibold">{eur(p.price)}</div>
            <div className="text-xs text-stone-500">{eur(pricePer100ml(p))} / 100 ml</div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-900 ring-1 ring-emerald-200">
        <span>{Math.round(DUPE.alt.similarity * 100)} % d&apos;actifs en commun</span>
        <strong>−{DUPE.alt.savingPct} %</strong>
      </div>
    </div>
  );
}

/* ---------- Le catalogue en vitrine ---------- */

function Catalogue() {
  return (
    <section className="mt-24 sm:mt-32">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_1.3fr] md:gap-12">
        <Reveal>
          <p className="label">Le catalogue</p>
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
            Les mieux notés, <em className="text-blush-600">étape par étape.</em>
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-stone-600">
            {PRODUCTS.length} produits de pharmacie et de grande surface, notés d&apos;après leur composition. Faites tourner pour les découvrir.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <ProductCarousel3D items={CAROUSEL} />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- L'offre ---------- */

const PROMISES = [
  { title: "Dans votre budget", text: "Vous fixez un montant, la routine le respecte sans la dépasser, avec le prix de chaque produit." },
  { title: "Des produits qui s'entendent", text: "Pas deux actifs qui s'annulent ou s'irritent : chaque association est vérifiée, matin et soir." },
  { title: "Rien de mauvais pour vous", text: "Les ingrédients à éviter pour votre peau sont écartés : parfum, comédogènes, grossesse." },
  { title: "Vos cheveux aussi", text: "Shampooing et soins selon votre cuir chevelu, vos boucles ou vos longueurs. Inclus dans le même abonnement." },
];

function Offer({ onStart }: { onStart: () => void }) {
  const [promo, setPromo] = useState<Promo | null>(null);
  useEffect(() => setPromo(activePromo()), []);
  const premium = PLAN_BY_ID.premium;
  const reduced = promoPrice(promo, "mensuel");
  return (
    <section className="mt-24 sm:mt-32">
      <Reveal>
        <p className="label">Premium</p>
        <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
          Une routine complète, <em className="text-blush-600">sans essais ratés.</em>
        </h2>
      </Reveal>
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
        {PROMISES.map((p, i) => (
          <Reveal key={p.title} className="border-t border-ink/15 py-6 sm:pb-10" delay={i * 90}>
            <div>
              <span className="font-serif text-sm tabular-nums text-blush-700">0{i + 1}</span>
              <h3 className="mt-3 font-serif text-2xl leading-tight sm:text-[1.7rem]">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-stone-600">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6 grid grid-cols-1 overflow-hidden rounded-[1.6rem] bg-white ring-1 ring-stone-200/80 md:grid-cols-[1.2fr_1fr]">
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 text-sm font-medium text-blush-700"><Moon className="h-4 w-4" /> Bientôt dans Premium</div>
          <ul className="mt-4 space-y-2.5">
            {["Des conseils sommeil et alimentation, parce que la peau en dépend aussi", "Une page cycle menstruel, si vous le souhaitez"].map((t) => (
              <li key={t} className="flex gap-2.5 text-stone-700"><Check className="mt-0.5 h-5 w-5 shrink-0 text-blush-600" />{t}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-center gap-3 bg-blush-50 p-6 sm:p-8">
          {promo && reduced != null && <span className="w-fit rounded-full bg-ink px-3 py-1 text-xs font-medium text-white">{promo.name} · jusqu&apos;au {promoEnd(promo)}</span>}
          <div>
            {reduced != null && <span className="mr-2 text-xl text-stone-400 line-through">{eur(premium.monthly)}</span>}
            <span className="font-serif text-5xl">{eur(reduced ?? premium.monthly)}</span>
            <span className="text-stone-600"> / mois</span>
          </div>
          <p className="text-sm text-stone-600">
            {promo && reduced != null ? `Prix réduit ${promoKeep(promo)}. ` : ""}Sans engagement, ou {eur(premium.yearly!)} par an.
          </p>
          <button onClick={onStart} className="btn-primary group mt-1 w-full">
            Commencer par le diagnostic gratuit <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </button>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Chiffres ---------- */

function Figures() {
  const items = [
    { v: PRODUCTS.length, l: "produits analysés" },
    { v: INGREDIENTS.length, l: "ingrédients expliqués" },
    { v: 2, l: "minutes pour le diagnostic" },
    { v: 0, l: "pisteur publicitaire" },
  ];
  return (
    <section className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-[1.6rem] bg-stone-200/80 ring-1 ring-stone-200/80 md:grid-cols-4">
      {items.map((it) => (
        <div key={it.l} className="bg-white px-6 py-8">
          <CountUp to={it.v} className="font-serif text-5xl tabular-nums" />
          <div className="mt-1 text-sm text-stone-600">{it.l}</div>
        </div>
      ))}
    </section>
  );
}

function CountUp({ to, className }: { to: number; className?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    const node = el.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || to === 0) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1100);
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(node);
    return () => io.disconnect();
  }, [to]);
  return <span ref={el} className={className}>{n}</span>;
}

/* ---------- Dernier appel ---------- */

function FinalCta({ onStart }: { onStart: () => void }) {
  return (
    <Reveal className="relative mt-20 overflow-hidden rounded-[2rem] bg-noir px-6 py-14 text-white sm:px-12 sm:py-20">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_80%_at_85%_60%,rgba(239,210,229,.2),transparent_70%)]" />
      <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="font-serif text-4xl leading-tight sm:text-6xl">
            Votre diagnostic <em className="text-blush-200">vous attend.</em>
          </h2>
          <p className="mt-4 max-w-md text-lg text-white/70">Deux minutes, sans inscription. Vous repartez avec une routine et son prix.</p>
          <button onClick={onStart} className="btn group mt-8 bg-white px-7! py-4! text-base! text-ink hover:bg-blush-100">
            Commencer mon diagnostic <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </button>
        </div>
        <div className="relative mx-auto hidden h-72 w-full max-w-sm md:block">
          {[STAGE[1].p, STAGE[2].p, STAGE[3].p].map((p, i) => (
            <div
              key={p.slug}
              className="absolute top-1/2 w-[42%]"
              style={{ left: `${[2, 29, 56][i]}%`, zIndex: i === 1 ? 2 : 1, transform: `translateY(-50%) rotate(${[-8, 0, 8][i]}deg) scale(${i === 1 ? 1.06 : 0.92})` }}
            >
              <div className="float rounded-[1.2rem] bg-white p-1.5 shadow-[0_30px_50px_-20px_rgba(0,0,0,.6)]" style={{ animationDelay: `${-i * 1.7}s`, animationDuration: "7s" }}>
                <ProductVisual category={p.category} brand={p.brand} image={p.image} sizes="240px" className="aspect-[4/5] w-full rounded-[0.9rem]!" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- Petits outils ---------- */

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const el = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { rootMargin: "0px 0px -12% 0px" });
    io.observe(el.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={el} className={`reveal ${on ? "in" : ""} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}

function ScoreRing({ score }: { score: number }) {
  const c = 2 * Math.PI * 18;
  return (
    <div className="relative h-11 w-11 shrink-0">
      <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90">
        <circle cx="22" cy="22" r="18" fill="none" stroke="#f0eeec" strokeWidth="4" />
        <circle cx="22" cy="22" r="18" fill="none" strokeWidth="4" strokeLinecap="round" stroke={scoreColor(score).ring} strokeDasharray={`${(score / 100) * c} ${c}`} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-ink">{score}</span>
    </div>
  );
}
