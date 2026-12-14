"use client";

import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HAIR_PRODUCTS } from "@/data/hair-products";
import { eur, monthlyCost } from "@/lib/pricing";
import { buildRoutine, ESSENTIAL_STEPS } from "@/lib/routine";
import { ProductThumb } from "./ui";

// Exemple réel calculé avec le vrai moteur de routine (peau mixte, imperfections, budget 30 €/mois)
const SAMPLE = buildRoutine({ skinType: "mixte", concerns: ["acne"], pregnant: false, noFragrance: false, maxPrice: null }, ESSENTIAL_STEPS, 30, "mensuel");
const HAIR = HAIR_PRODUCTS.find((h) => h.category === "shampoing")!;

const TAGS = [
  { name: "Niacinamide", kind: "Actif", cls: "text-emerald-700 ring-emerald-500/70", dot: "bg-emerald-500", pos: "left-0 top-[3%] sm:top-[14%] lg:left-[-4%]" },
  { name: "Parfum ajouté", kind: "À surveiller", cls: "text-rose-700 ring-rose-500/70", dot: "bg-rose-500", pos: "left-0 top-[14%] sm:top-[56%] lg:left-[-8%]" },
];

/** Haut de page clair : la routine personnalisée au premier plan, la lecture des ingrédients en illustration. */
export function HeroLight({ onStart }: { onStart: () => void }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 150);
    return () => clearTimeout(t);
  }, []);
  const picks = SAMPLE.ok ? SAMPLE.picks : [];
  const total = picks.reduce((s, p) => s + monthlyCost(p.product), 0);

  return (
    <section className="bleed relative -mt-8 overflow-hidden bg-gradient-to-b from-[#f3f0ee] via-[#f5eee9] to-[#f8eade] px-4 pb-16 pt-28 sm:pb-24 sm:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* Texte */}
        <div className="text-center lg:text-left">
          <p className="text-[0.78rem] font-medium uppercase tracking-[0.18em] text-blush-700">Routine personnalisée · peau et cheveux</p>
          <h1 className="mx-auto mt-4 max-w-xl font-serif text-[2.6rem] leading-[1.03] tracking-tight text-ink sm:text-6xl lg:mx-0">
            La bonne routine pour votre peau <em className="text-blush-600">et vos cheveux.</em>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-stone-600 lg:mx-0">
            Quelques questions, et on choisit pour vous des produits adaptés, qui vont bien ensemble et qui tiennent dans votre budget. Chaque formule est lue ingrédient par ingrédient.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <button onClick={onStart} className="btn w-full bg-ink px-7! py-4! text-base! text-white hover:bg-black sm:w-auto">
              Commencer mon diagnostic <ArrowRight className="h-5 w-5" />
            </button>
            <Link href="/produits" className="btn w-full px-6! py-4! text-base! text-ink ring-1 ring-stone-300 hover:bg-white/70 sm:w-auto">
              Explorer le site
            </Link>
          </div>
          <p className="mt-4 text-sm text-stone-500">Gratuit · 2 minutes · Sans inscription</p>
        </div>

        {/* Illustration : texture lue + carte routine */}
        <div className="relative mx-auto aspect-[3/4] w-full sm:aspect-square max-w-[30rem]">
          {/* Texture */}
          <div className="absolute left-[18%] top-[2%] w-[58%] sm:left-[10%]">
            <div className="relative aspect-square rounded-full bg-[radial-gradient(circle_at_36%_30%,#fffaf0_0%,#f6dfa6_30%,#e2b45e_70%,#c18a37_100%)] shadow-[inset_0_0_30px_rgba(120,70,10,.35),0_30px_60px_-30px_rgba(150,100,40,.6)]">
              {[[30, 26, 7], [46, 18, 4], [58, 32, 11], [68, 22, 5], [40, 44, 3], [54, 50, 6]].map(([x, y, r], i) => (
                <span key={i} className="absolute rounded-full bg-white/25 ring-1 ring-[#a8742a]/50" style={{ left: `${x}%`, top: `${y}%`, width: r * 2.4, height: r * 2.4 }} />
              ))}
            </div>
            <div className="relative -mt-[38%] ml-[6%] aspect-square w-[88%] rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(255,255,255,.96)_0%,rgba(250,242,233,.78)_55%,rgba(214,186,150,.6)_100%)] shadow-[inset_0_0_24px_rgba(160,120,70,.3)] ring-1 ring-[#d6b78a]/60" />
            <div aria-hidden className="pointer-events-none absolute -inset-x-[30%] top-0 h-[22%] overflow-hidden">
              <div className="scan-sweep h-full w-full bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,.75)_50%,rgba(255,255,255,0)_100%)]" />
            </div>
          </div>
          {TAGS.map((t, i) => (
            <div key={t.name} className={`absolute z-10 ${t.pos} flex items-center transition duration-700`} style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateX(-12px)", transitionDelay: `${300 + i * 200}ms` }}>
              <span className={`rounded-full bg-white/90 px-3 py-1.5 shadow-[0_10px_30px_-12px_rgba(60,40,20,.35)] ring-[1.5px] backdrop-blur ${t.cls}`}>
                <span className="block text-[0.6rem] font-medium uppercase tracking-[0.12em] opacity-70">{t.kind}</span>
                <span className="block text-sm font-semibold">{t.name}</span>
              </span>
              <span className="hidden w-8 border-t-[1.5px] border-dashed border-current opacity-50 sm:block" />
              <span className={`hidden h-2.5 w-2.5 rounded-full ring-2 ring-white sm:block ${t.dot}`} />
            </div>
          ))}

          {/* Carte routine */}
          <div
            className="absolute bottom-0 right-0 w-[72%] min-w-[15.5rem] rounded-[1.4rem] bg-white p-4 shadow-[0_30px_70px_-25px_rgba(70,40,20,.45)] ring-1 ring-stone-200/80 transition duration-700 sm:p-5"
            style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(16px)", transitionDelay: "200ms" }}
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-serif text-lg leading-tight">Votre routine</span>
              <span className="rounded-full bg-blush-50 px-2 py-0.5 text-[0.7rem] font-medium text-blush-700">Peau mixte</span>
            </div>
            <ul className="mt-3 space-y-2">
              {picks.map((p) => (
                <li key={p.step.id} className="flex items-center gap-2.5">
                  <ProductThumb category={p.product.category} brand={p.product.brand} image={p.product.image} className="h-9 w-9 shrink-0 rounded-lg!" sizes="36px" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.68rem] uppercase tracking-wide text-stone-500">{p.step.label}</span>
                    <span className="block truncate text-[0.8rem] font-medium">{p.product.name}</span>
                  </span>
                  <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                </li>
              ))}
              <li className="flex items-center gap-2.5 border-t border-stone-100 pt-2">
                <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-stone-50">
                  <Image src={HAIR.image} alt="" fill sizes="36px" className="object-contain" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.68rem] uppercase tracking-wide text-stone-500">Cheveux · shampooing</span>
                  <span className="block truncate text-[0.8rem] font-medium">{HAIR.name}</span>
                </span>
                <Check className="h-4 w-4 shrink-0 text-emerald-600" />
              </li>
            </ul>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 rounded-xl bg-emerald-50 px-3 py-2 text-[0.78rem] text-emerald-900">
              <span>{eur(total)} / mois</span>
              <span className="font-medium">dans le budget de 30 €</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
