"use client";

import { ArrowRight, ArrowUpRight, Check, Clock, Moon, Puzzle, ShieldCheck, UserRoundX, Wallet, Wind } from "lucide-react";
import { PLAN_BY_ID } from "@/lib/plans";
import { activePromo, promoEnd, promoKeep, promoPrice, type Promo } from "@/lib/promo";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { INGREDIENTS } from "@/data/ingredients";
import { PRODUCT_BY_SLUG, PRODUCTS } from "@/data/products";
import { analyzeProduct } from "@/lib/analyze";
import { CATEGORIES, RATINGS } from "@/lib/labels";
import { alternativesForProduct } from "@/lib/match";
import { eur, pricePer100ml } from "@/lib/pricing";
import type { Product } from "@/lib/types";
import { ProductVisual } from "./ProductVisual";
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
    title: "Sept questions, deux minutes.",
    text: "Votre peau en fin de journée, ce qui vous gêne, ce que vous voulez dépenser. Pas de compte à créer, vos réponses restent sur votre appareil.",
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
      <Story />
      <Offer onStart={onStart} />
      <Catalogue />
      <Figures />
      <FinalCta onStart={onStart} />
      <p className="mt-6 text-center text-xs text-stone-500">
        Photos et listes d&apos;ingrédients :{" "}
        <a href="https://world.openbeautyfacts.org" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Open Beauty Facts</a>{" "}
        (CC BY-SA). Prix publics indicatifs. Peaussibility n&apos;est lié à aucune des marques citées.
      </p>
    </div>
  );
}

/* ---------- Haut de page ---------- */

function Hero({ onStart }: { onStart: () => void }) {
  const [m, setM] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    setNarrow(mq.matches);
    mq.addEventListener("change", (e) => setNarrow(e.matches));
    const on = () => setScrollY(Math.min(window.scrollY, 800));
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <section
      className="bleed relative -mt-8 overflow-hidden"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        setM({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
      }}
      onPointerLeave={() => setM({ x: 0, y: 0 })}
    >
      {/* Lumière de studio */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_72%,#f7d9cf_0%,rgba(253,246,244,0)_70%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-blush-50 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 pt-10 text-center sm:pt-14">
        <h1 className="fade-up mx-auto max-w-5xl font-serif text-[2.6rem] leading-[1.03] tracking-tight [animation-delay:.08s] sm:text-6xl lg:text-[4.5rem]">
          Savez-vous vraiment ce qui est bon <em className="text-blush-600">pour votre peau&nbsp;?</em>
        </h1>
        <p className="fade-up mx-auto mt-5 max-w-xl text-lg leading-relaxed text-stone-600 [animation-delay:.16s]">
          Ici, pas de routine toute faite : on compose la vôtre selon votre peau, vos cheveux et votre budget, avec des produits qui vont bien ensemble. Pour être bien dans votre peau, sans acheter au hasard.
        </p>
        <div className="fade-up mt-8 flex flex-col items-center justify-center gap-3 [animation-delay:.24s] sm:flex-row">
          <button onClick={onStart} className="btn-primary group w-full px-7! py-4! text-base! sm:w-auto">
            Commencer mon diagnostic
            <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </button>
          <Link href="/decouvrir" className="btn-ghost w-full px-6! py-4! text-base! sm:w-auto">Explorer le site</Link>
        </div>
        <ul className="fade-up mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-stone-600 [animation-delay:.3s]">
          <li className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-blush-600" /> 2 minutes</li>
          <li className="flex items-center gap-1.5"><UserRoundX className="h-4 w-4 text-blush-600" /> Sans inscription</li>
          <li className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-blush-600" /> Vos réponses restent sur votre appareil</li>
        </ul>
      </div>

      {/* Les produits, en éventail de photos */}
      <div className="relative mx-auto mt-12 h-[330px] max-w-5xl sm:mt-4 sm:h-[400px]">
        {STAGE.map(({ p, x, y, r, depth, delay }, i) => (
          <Link
            key={p.slug}
            href={`/produits/${p.slug}`}
            aria-label={p.name}
            className={`group absolute left-1/2 top-0 w-[44%] sm:w-[19%] ${i === 0 || i === 4 ? "max-sm:hidden" : ""}`}
            style={{
              transform: `translate(calc(-50% + ${x * (narrow ? 1.5 : 3.05)}%), ${y}%) translate3d(${m.x * depth * -26}px, ${m.y * depth * -14 + (narrow ? 0 : scrollY * depth * -0.06)}px, 0) rotate(${r}deg)`,
              zIndex: Math.round(depth * 10),
              transition: "transform .5s cubic-bezier(.2,.7,.2,1)",
            }}
          >
            <div className="float" style={{ animationDelay: `${delay}s`, animationDuration: "7s" }}>
              <div className="rounded-[1.4rem] bg-white p-1.5 shadow-[0_24px_50px_-20px_rgba(43,37,34,.45)] ring-1 ring-stone-200/70 transition duration-500 group-hover:-translate-y-3 group-hover:rotate-[-2deg] group-hover:shadow-[0_34px_60px_-20px_rgba(43,37,34,.5)]">
                <ProductVisual
                  category={p.category}
                  brand={p.brand}
                  image={p.image}
                  sizes="(min-width: 640px) 260px, 200px"
                  className="aspect-[4/5] w-full rounded-[1.1rem]!"
                />
                <div className="px-2 pb-1.5 pt-2 text-left">
                  <div className="truncate text-[11px] uppercase tracking-wide text-stone-500">{p.brand}</div>
                  <div className="truncate text-sm font-medium">{eur(p.price)}</div>
                </div>
              </div>
            </div>
          </Link>
        ))}

        {/* Étiquettes flottantes */}
        <Tag className="left-[0%] top-[4%] lg:left-[-6%] [animation-delay:-1s] max-sm:hidden" m={m} depth={1.6}>
          <ScoreRing score={DECODED_SCORE} />
          <div className="text-left">
            <div className="text-xs text-stone-500">Composition</div>
            <div className="text-sm font-medium">{DECODED.brand} · Sérum niacinamide</div>
          </div>
        </Tag>
        {DUPE && (
          <Tag className="right-[0%] top-[78%] scale-90 [animation-delay:-3s] sm:scale-100 sm:right-[0%] sm:top-[8%]" m={m} depth={1.8}>
            <div className="text-left">
              <div className="text-xs text-stone-500">Alternative trouvée</div>
              <div className="text-sm font-semibold text-emerald-700">−{DUPE.alt.savingPct} % au 100 ml</div>
            </div>
          </Tag>
        )}
        <Tag className="bottom-[2%] left-[2%] bg-ink! text-white ring-0! [animation-delay:-4s] max-sm:hidden sm:right-[8%]" m={m} depth={2}>
          <div className="text-left">
            <div className="text-xs opacity-70">Compatibilité</div>
            <div className="text-sm font-medium">Niacinamide + BHA · Duo gagnant</div>
          </div>
        </Tag>
      </div>
    </section>
  );
}

function Tag({ children, className = "", m, depth }: { children: ReactNode; className?: string; m: { x: number; y: number }; depth: number }) {
  return (
    <div
      className={`float absolute z-30 flex items-center gap-3 rounded-2xl bg-white/90 p-3 pr-4 shadow-lg ring-1 ring-stone-200 backdrop-blur ${className}`}
      style={{ translate: `${m.x * depth * -30}px ${m.y * depth * -18}px`, transition: "translate .6s cubic-bezier(.2,.7,.2,1)" }}
    >
      {children}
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
          <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-br from-white to-blush-100 shadow-[0_30px_80px_-40px_rgba(158,77,59,.45)] ring-1 ring-blush-200/60">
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
      <p className="mt-2 text-xs text-stone-500">Question 3 sur 7</p>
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
    <section className="mt-24 sm:mt-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">Le catalogue</p>
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl">Les mieux notés, par étape.</h2>
        </div>
        <Link href="/produits?sort=score" className="group inline-flex items-center gap-1.5 text-sm font-medium text-blush-700">
          Tout le catalogue <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
      <div className="bleed mt-8">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-6 sm:scroll-px-[max(1rem,calc(50vw-36rem+1rem))] sm:px-[max(1rem,calc(50vw-36rem+1rem))]">
          {STRIP.map(({ p, score }) => {
            return (
              <Link key={p.slug} href={`/produits/${p.slug}`} className="group w-[68vw] max-w-[270px] shrink-0 snap-start">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-white ring-1 ring-stone-200/80">
                  <ProductVisual
                    category={p.category}
                    brand={p.brand}
                    image={p.image}
                    sizes="270px"
                    className="absolute inset-0 h-full w-full rounded-none! transition duration-700 ease-out group-hover:scale-105"
                  />
                  <span className={`absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold backdrop-blur ${scoreColor(score).text}`}>{score}/100</span>
                </div>
                <div className="mt-3 px-1">
                  <div className="text-xs uppercase tracking-wide text-stone-500">{p.brand} · {CATEGORIES[p.category]}</div>
                  <div className="mt-0.5 font-medium leading-snug group-hover:text-blush-700">{p.name}</div>
                  <div className="mt-1 text-sm text-stone-600">{eur(p.price)}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- L'offre ---------- */

const PROMISES = [
  { icon: Wallet, title: "Dans votre budget", text: "Vous fixez un montant, la routine le respecte sans la dépasser, avec le prix de chaque produit." },
  { icon: Puzzle, title: "Des produits qui s'entendent", text: "Pas deux actifs qui s'annulent ou s'irritent : chaque association est vérifiée, matin et soir." },
  { icon: ShieldCheck, title: "Rien de mauvais pour vous", text: "Les ingrédients à éviter pour votre peau sont écartés : parfum, comédogènes, grossesse." },
  { icon: Wind, title: "Vos cheveux aussi", text: "Shampooing et soins selon votre cuir chevelu, vos boucles ou vos longueurs. Inclus dans le même abonnement." },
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
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROMISES.map((p, i) => (
          <Reveal key={p.title} className="card p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush-100 text-blush-700">
              <p.icon className="h-5 w-5" strokeWidth={1.7} />
            </span>
            <h3 className="mt-4 font-serif text-2xl">{p.title}</h3>
            <p className="mt-2 leading-relaxed text-stone-600">{p.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-4 grid grid-cols-1 overflow-hidden rounded-[1.6rem] bg-white ring-1 ring-stone-200/80 md:grid-cols-[1.2fr_1fr]">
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
    <Reveal className="relative mt-20 overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-white sm:px-12 sm:py-20">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_80%_at_85%_60%,rgba(217,130,109,.45),transparent_70%)]" />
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

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { rootMargin: "0px 0px -12% 0px" });
    io.observe(el.current!);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={el} className={`reveal ${on ? "in" : ""} ${className}`}>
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
