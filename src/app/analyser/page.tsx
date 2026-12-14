"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { analyzeInci } from "@/lib/analyze";
import { alternativesForInci, matchAnalysis } from "@/lib/match";
import { eur, pricePer100ml } from "@/lib/pricing";
import { SKIN_TYPES } from "@/lib/labels";
import { AnalysisSummary, IngredientTable, ScoreBadge, scoreColor } from "@/components/ui";
import { useProfile } from "@/components/ProfileProvider";
import { InciScanner } from "@/components/InciScanner";
import { Pairings } from "@/components/Pairings";
import { PageHero } from "@/components/DarkBand";
import { UniverseSwitch, type Universe } from "@/components/RoutineTabs";
import { HairScanResult } from "@/components/ProductScanner";
import { hairReport } from "@/lib/hair";

const EXAMPLES = [
  {
    label: "Crème parfumée",
    inci: "Aqua, Glycerin, Cocos Nucifera Oil, Isopropyl Myristate, Cetearyl Alcohol, Dimethicone, Parfum, Limonene, Linalool, Phenoxyethanol, Methylparaben",
  },
  {
    label: "Sérum niacinamide",
    inci: "Aqua, Niacinamide, Glycerin, Zinc PCA, Panthenol, Sodium Hyaluronate, Allantoin, Xanthan Gum, Phenoxyethanol, Ethylhexylglycerin",
  },
  {
    label: "Sérum rétinol",
    inci: "Squalane, Caprylic/Capric Triglyceride, Retinol, Bakuchiol, Tocopherol, Bisabolol, Rosa Canina Fruit Oil",
  },
];

export default function AnalyserPage() {
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [fromPhoto, setFromPhoto] = useState(false);
  const [mode, setMode] = useState<Universe>("peau");
  const { profile, isSet } = useProfile();
  const a = useMemo(() => (submitted ? analyzeInci(submitted) : null), [submitted]);
  const alts = useMemo(() => (submitted ? alternativesForInci(submitted) : []), [submitted]);

  return (
    <div className="space-y-8">
      <PageHero
        title="Analyser une composition"
        top={<UniverseSwitch value={mode} onChange={setMode} dark />}
        text={mode === "cheveux" ? "Scannez ou collez la liste d'ingrédients d'un shampooing ou d'un soin cheveux." : "Scannez ou collez la liste d'ingrédients (INCI) de n'importe quel produit, même s'il n'est pas dans l'annuaire."}
      />

      <div className="card space-y-3 p-5">
        <InciScanner onText={(t) => { setText(t); setSubmitted(t); setFromPhoto(true); }} />
        <div className="flex items-center gap-3 text-xs text-stone-500">
          <span className="h-px flex-1 bg-stone-200" /> ou collez la liste <span className="h-px flex-1 bg-stone-200" />
        </div>
        {fromPhoto && (
          <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
            Voici le texte lu sur la photo. Vérifiez-le et corrigez si besoin, puis cliquez sur « Analyser » à nouveau.
          </p>
        )}
        <textarea
          className="input min-h-36 font-mono"
          placeholder="Ingredients: Aqua, Glycerin, Niacinamide, …"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex flex-wrap items-center gap-2">
          <button className="btn-primary" onClick={() => { setSubmitted(text); setFromPhoto(false); }} disabled={!text.trim()}>Analyser</button>
          <span className="text-xs text-stone-500">Exemples :</span>
          {EXAMPLES.map((ex) => (
            <button key={ex.label} className="chip-off text-xs!" onClick={() => { setText(ex.inci); setSubmitted(ex.inci); }}>
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      {a && mode === "cheveux" && <HairScanResult f={{ analysis: a, source: "photo" }} r={hairReport(submitted)} />}
      {a && mode === "peau" && (
        <>
          {isSet && (
            <div className="card flex items-center justify-between p-4">
              <span>Correspondance avec votre peau {SKIN_TYPES[profile.skinType!].toLowerCase()}</span>
              <span className={`text-2xl font-semibold ${scoreColor(matchAnalysis(a, profile)).text}`}>{matchAnalysis(a, profile)}%</span>
            </div>
          )}
          <AnalysisSummary a={a} />
          <section>
            <h2 className="mb-3 font-serif text-2xl">Ingrédient par ingrédient</h2>
            <IngredientTable a={a} />
          </section>
          <Pairings side={{ analysis: a }} />
          <section>
            <h2 className="mb-1 font-serif text-2xl">Produits aux actifs similaires</h2>
            <p className="mb-3 text-sm text-stone-600">Classés par similarité de composition, avec leur prix.</p>
            {alts.length ? (
              <div className="card divide-y divide-stone-100">
                {alts.map((x) => (
                  <Link key={x.product.slug} href={`/produits/${x.product.slug}`} className="flex items-center gap-4 px-4 py-3 hover:bg-stone-50">
                    <div className="flex-1">
                      <div className="text-xs uppercase text-stone-500">{x.product.brand}</div>
                      <div className="font-medium">{x.product.name}</div>
                    </div>
                    <span className="text-xs text-stone-500">{Math.round(x.similarity * 100)} % similaire</span>
                    <span className="hidden text-xs text-stone-500 sm:inline">{eur(pricePer100ml(x.product))}/100 ml</span>
                    <span className="w-20 text-right font-semibold">{eur(x.product.price)}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="card p-5 text-sm text-stone-500">Pas assez d&apos;actifs identifiés pour proposer des produits similaires.</p>
            )}
          </section>
        </>
      )}
      {!a && (
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["1", "Copiez la liste INCI", "Sur l'emballage ou le site de la marque."],
            ["2", "On identifie chaque ingrédient", "Fonction, note, comédogénicité, allergènes."],
            ["3", "Score & alternatives", "Compatibilité par type de peau et produits similaires."],
          ].map(([n, t, d]) => (
            <div key={n} className="card p-5">
              <ScoreBadge score={Number(n) * 30} />
              <div className="mt-2 font-medium">{t}</div>
              <p className="text-sm text-stone-600">{d}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
