"use client";

import Link from "next/link";
import { useMemo } from "react";
import { CalendarCheck, Camera, Crown, Lock, SlidersHorizontal, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/DarkBand";
import { EvolutionChart } from "@/components/EvolutionChart";
import { useProfile } from "@/components/ProfileProvider";
import { metricsFor, type CheckIn, type Metric } from "@/lib/tracking";
import { PLAN_BY_ID } from "@/lib/plans";
import { activePromo, promoPrice } from "@/lib/promo";
import { eur } from "@/lib/pricing";

/** Notes d'exemple (1 à 5) sur quatre points, toutes les deux semaines : progression régulière, sans miracle. */
const EXAMPLE: number[][] = [
  [2, 3, 2, 2],
  [3, 3, 2, 3],
  [3, 4, 3, 3],
  [4, 4, 4, 3],
];

function isoDaysAgo(d: number) {
  const x = new Date();
  x.setDate(x.getDate() - d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
}

const FEATURES = [
  { icon: CalendarCheck, title: "Un point peau toutes les 2 semaines", text: "1 minute pour noter hydratation, confort, éclat et vos priorités." },
  { icon: TrendingUp, title: "Votre courbe d'évolution", text: "Voyez ce qui s'améliore, critère par critère." },
  { icon: Camera, title: "Avant / après en photo", text: "Photo guidée au même cadrage, à comparer d'un geste." },
  { icon: SlidersHorizontal, title: "Des conseils qui s'ajustent", text: "Une réaction, un critère qui baisse : on vous dit quoi changer." },
];

/** Page « Mon suivi » pour les comptes sans Premium : aperçu de la fonction, clairement réservé à l'abonnement. */
export function SuiviTeaser() {
  const { profile, isSet } = useProfile();
  const metrics: Metric[] = isSet ? metricsFor(profile).slice(0, 4) : ["hydratation", "confort", "eclat", "imperfections"];
  const checkIns = useMemo<CheckIn[]>(
    () =>
      EXAMPLE.map((row, i) => ({
        id: `ex-${i}`,
        date: isoDaysAgo((EXAMPLE.length - 1 - i) * 14),
        ratings: Object.fromEntries(metrics.map((m, j) => [m, row[j % row.length]])),
        reaction: "aucune",
        context: [],
        note: "",
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [metrics.join()],
  );
  const premium = PLAN_BY_ID.premium;
  const promo = promoPrice(activePromo(), "mensuel");
  const price = (
    <span className="whitespace-nowrap">
      {promo != null && <s className="mr-1 opacity-60">{eur(premium.monthly)}</s>}
      {eur(promo ?? premium.monthly)}/mois
    </span>
  );

  return (
    <div className="space-y-8">
      <PageHero
        top={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blush-200 ring-1 ring-white/15">
            <Crown className="h-3.5 w-3.5" />Réservé à Premium
          </span>
        }
        title={<>Mon suivi peau</>}
        text="Notez votre peau toutes les deux semaines et voyez-la changer : courbe, photos avant / après et conseils qui s'adaptent."
      >
        <div className="fade-up mt-6 flex flex-wrap items-center gap-3 [animation-delay:.16s]">
          <Link href="/abonnement?plan=premium&cycle=mensuel" className="btn bg-white py-2.5! text-noir hover:bg-blush-100">
            Débloquer mon suivi · {price}
          </Link>
          <Link href="/tarifs" className="text-sm text-white/70 underline-offset-2 hover:text-white hover:underline">Voir les formules</Link>
        </div>
      </PageHero>

      <section className="card relative overflow-hidden p-5">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h2 className="font-serif text-2xl">Votre évolution</h2>
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">Exemple</span>
        </div>
        <EvolutionChart checkIns={checkIns} metrics={metrics} />
        <p className="mt-2 text-xs text-stone-500">Courbe d&apos;exemple sur 6 semaines. Avec Premium, elle se dessine avec vos propres notes.</p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {FEATURES.map((f) => (
          <div key={f.title} className="card flex gap-3 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blush-100 text-blush-700">
              <f.icon className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <div>
              <div className="font-medium">{f.title}</div>
              <p className="mt-0.5 text-sm text-stone-600">{f.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section>
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h2 className="font-serif text-2xl">Mon bilan</h2>
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">Exemple</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
            <TrendingUp className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.8} />
            <div>
              <div className="font-medium">Votre hydratation progresse</div>
              <p className="mt-0.5 text-sm opacity-90">Gardez votre routine telle quelle : elle commence à porter ses fruits.</p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-white p-4">
            <div className="select-none blur-[5px]" aria-hidden>
              <div className="font-medium">Conseil personnalisé</div>
              <p className="mt-0.5 text-sm text-stone-600">Ce conseil dépend de vos propres notes et de votre routine.</p>
            </div>
            <div className="absolute inset-0 flex items-center justify-center gap-2 text-sm font-medium text-stone-700">
              <Lock className="h-4 w-4" />Avec Premium
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden rounded-3xl bg-noir p-6 text-white sm:p-8">
        <h3 className="font-serif text-3xl leading-tight">Suivez votre peau pour de vrai</h3>
        <p className="mt-2 max-w-xl text-sm text-stone-200">
          Le suivi est compris dans Premium, avec votre routine complète peau et cheveux. Sans engagement.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href="/abonnement?plan=premium&cycle=mensuel" className="btn bg-white text-ink hover:bg-blush-50">
            Passer à Premium {price}
          </Link>
          <Link href="/tarifs" className="text-sm text-stone-300 underline-offset-2 hover:text-white hover:underline">Voir les formules</Link>
        </div>
      </div>
    </div>
  );
}
