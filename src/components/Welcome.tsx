"use client";

import { ArrowRight, Clock, ShieldCheck, UserRoundX } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { PRODUCT_BY_SLUG } from "@/data/products";
import { analyzeProduct } from "@/lib/analyze";
import { CATEGORIES } from "@/lib/labels";
import { eur } from "@/lib/pricing";
import { ProductThumb, scoreColor } from "./ui";

// Exemple réel tiré du catalogue : une routine peau mixte à imperfections.
const ROUTINE = ["basique-gel-nettoyant-ceramides", "basique-niacinamide-10-zinc", "kori-gel-creme-niacinamide", "kori-fluide-invisible-spf50"].map(
  (s) => PRODUCT_BY_SLUG.get(s)!,
);
const FEATURED = PRODUCT_BY_SLUG.get("lumen-gel-purifiant-bha")!;

const STEPS = [
  { n: "1", title: "Vous répondez", text: "7 questions sur votre peau, vos envies et votre budget." },
  { n: "2", title: "On décode", text: "Les ingrédients qui vous conviennent et ceux à éviter, expliqués simplement." },
  { n: "3", title: "Vous choisissez", text: "Une routine au prix affiché, puis un suivi pour voir ce qui marche." },
];

export function Welcome({ onStart }: { onStart: () => void }) {
  const total = ROUTINE.reduce((s, p) => s + p.price, 0);
  const score = analyzeProduct(FEATURED).score;
  const box = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <div className="space-y-20 pb-6">
      <section className="grid grid-cols-1 items-center gap-12 pt-4 md:min-h-[calc(100dvh-180px)] md:grid-cols-[1.05fr_1fr]">
        <div className="fade-up">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-medium text-blush-700 shadow-sm ring-1 ring-blush-200">
            <span className="h-1.5 w-1.5 rounded-full bg-blush-600" /> Diagnostic de peau gratuit
          </p>
          <h1 className="font-serif text-[2.6rem] leading-[1.08] tracking-tight sm:text-6xl">
            Une routine pensée pour votre peau, <em className="text-blush-600">et pour votre budget.</em>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-600">
            Sept questions sur votre peau et vos habitudes. En retour, les ingrédients qui vous conviennent, ceux à éviter, et une routine
            dont vous connaissez le prix avant d&apos;acheter.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button onClick={onStart} className="btn-primary group px-7! py-4! text-base!">
              Commencer mon diagnostic
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </button>
            <Link href="/decouvrir" className="btn-ghost px-6! py-4! text-base!">Explorer le site</Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-600">
            <li className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-blush-600" /> 2 minutes</li>
            <li className="flex items-center gap-1.5"><UserRoundX className="h-4 w-4 text-blush-600" /> Sans inscription</li>
            <li className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-blush-600" /> Vos réponses restent sur votre appareil</li>
          </ul>
        </div>

        {/* Aperçu de ce que l'on obtient : réagit légèrement au survol */}
        <div
          ref={box}
          className="fade-up relative mx-auto w-full max-w-md [animation-delay:.15s] md:py-10"
          style={{ perspective: "1200px" }}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const r = box.current!.getBoundingClientRect();
            setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -6, y: ((e.clientX - r.left) / r.width - 0.5) * 8 });
          }}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        >
          <div
            className="transition-transform duration-300 ease-out"
            style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transformStyle: "preserve-3d" }}
          >
            <div className="card p-5 shadow-xl shadow-blush-200/50">
              <span className="label mb-0!">Exemple · peau mixte</span>
              <div className="mt-4 text-sm font-medium">À rechercher</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {["Niacinamide", "Acide salicylique", "Céramides"].map((x) => (
                  <span key={x} className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs text-emerald-800">{x}</span>
                ))}
              </div>
              <div className="mt-3 text-sm font-medium">À éviter</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {["Alcool dénaturé", "Huile de coco"].map((x) => (
                  <span key={x} className="rounded-full bg-rose-50 px-2.5 py-1 text-xs text-rose-800">{x}</span>
                ))}
              </div>
              <div className="mt-5 border-t border-stone-100 pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium">Votre routine</span>
                  <span className="text-sm text-stone-500">{ROUTINE.length} étapes · <strong className="text-ink">{eur(total)}</strong></span>
                </div>
                <ul className="mt-2 space-y-2">
                  {ROUTINE.map((p) => (
                    <li key={p.slug} className="flex items-center gap-3">
                      <ProductThumb category={p.category} brand={p.brand} className="h-9 w-9 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm">{p.name}</div>
                        <div className="text-xs text-stone-500">{CATEGORIES[p.category]}</div>
                      </div>
                      <span className="text-sm tabular-nums text-stone-600">{eur(p.price)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="float absolute -top-9 right-3 hidden items-center gap-3 rounded-2xl bg-white p-3 pr-4 shadow-lg ring-1 ring-stone-200 sm:flex" style={{ transform: "translateZ(40px)" }}>
              <ScoreRing score={score} />
              <div>
                <div className="text-xs text-stone-500">Composition</div>
                <div className="max-w-28 truncate text-sm font-medium">{FEATURED.name}</div>
              </div>
            </div>
            <div className="float absolute -bottom-6 -right-4 hidden rounded-2xl bg-ink px-4 py-3 text-white shadow-lg [animation-delay:-2s] sm:block" style={{ transform: "translateZ(60px)" }}>
              <div className="text-xs opacity-70">Compatibilité</div>
              <div className="text-sm font-medium">Niacinamide + BHA · Duo gagnant</div>
            </div>
          </div>
        </div>
      </section>

      <section className="fade-up [animation-delay:.3s]">
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="card flex gap-4 p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blush-100 font-serif text-lg text-blush-700">{s.n}</span>
              <div>
                <div className="font-medium">{s.title}</div>
                <p className="mt-0.5 text-sm text-stone-600">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8 text-center">
          <button onClick={onStart} className="btn-primary">Commencer <ArrowRight className="h-4 w-4" /></button>
        </div>
      </section>
    </div>
  );
}

function ScoreRing({ score }: { score: number }) {
  const c = 2 * Math.PI * 18;
  return (
    <div className="relative h-11 w-11">
      <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90">
        <circle cx="22" cy="22" r="18" fill="none" stroke="#f0eeec" strokeWidth="4" />
        <circle cx="22" cy="22" r="18" fill="none" strokeWidth="4" strokeLinecap="round" stroke={scoreColor(score).ring} strokeDasharray={`${(score / 100) * c} ${c}`} />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold">{score}</span>
    </div>
  );
}
