import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, PRODUCT_BY_SLUG } from "@/data/products";
import { analyzeProduct } from "@/lib/analyze";
import { CATEGORIES, SKIN_TYPES } from "@/lib/labels";
import { alternativesForProduct } from "@/lib/match";
import { durationMonths, eur, monthlyCost, pricePer100ml, USAGE } from "@/lib/pricing";
import { AnalysisSummary, IngredientTable, ProductThumb, ScoreBadge } from "@/components/ui";
import { PersonalMatch } from "@/components/PersonalMatch";
import { Pairings } from "@/components/Pairings";
import { productSide } from "@/lib/compat";
import { DarkBand } from "@/components/DarkBand";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = PRODUCT_BY_SLUG.get((await params).slug);
  if (!p) return { title: "Produit introuvable" };
  const a = analyzeProduct(p);
  return {
    title: `${p.name}, ${p.brand}`,
    description: `${p.name} de ${p.brand} : note de composition ${a.score}/100, ${a.items.length} ingrédients analysés, ${eur(p.price)}. Alternatives moins chères et produits à associer.`,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = PRODUCT_BY_SLUG.get((await params).slug);
  if (!p) notFound();
  const a = analyzeProduct(p);
  const alts = alternativesForProduct(p);
  const usage = USAGE[p.category];

  return (
    <div className="space-y-8">
      <DarkBand width="max-w-6xl">
      <nav className="text-sm text-white/50">
        <Link href="/produits" className="hover:underline">Produits</Link> ›{" "}
        <Link href={`/produits?cat=${p.category}`} className="hover:underline">{CATEGORIES[p.category]}</Link>
      </nav>

      <section className="mt-6 grid gap-6 md:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-5 sm:flex-row">
          <figure className="shrink-0">
            <ProductThumb category={p.category} brand={p.brand} image={p.image} className="h-44 w-44 text-5xl shadow-lg sm:h-40 sm:w-40" />
            {p.source && (
              <figcaption className="mt-1.5 text-[11px] leading-tight text-white/45">
                Photo et ingrédients :{" "}
                <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">Open Beauty Facts</a>
                <br />
                licence CC BY-SA
              </figcaption>
            )}
          </figure>
          <div>
            <div className="text-sm uppercase tracking-[0.14em] text-blush-200">{p.brand}</div>
            <h1 className="mt-1 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">{p.name}</h1>
            <p className="mt-3 max-w-xl text-white/60">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-white/80 ring-1 ring-white/15">{CATEGORIES[p.category]}</span>
              {p.skinTypes.map((t) => (
                <span key={t} className="rounded-full bg-white/10 px-2.5 py-1 text-white/80 ring-1 ring-white/15">Peau {SKIN_TYPES[t].toLowerCase()}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="card space-y-3 p-5 text-ink">
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-semibold">{eur(p.price)}</span>
            <span className="text-sm text-stone-500">{p.volume} ml</span>
          </div>
          <p className="-mt-2 text-xs text-stone-500">Prix public indicatif, il peut varier selon le magasin.</p>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-stone-50 p-3">
              <dt className="text-xs text-stone-500">Prix au 100 ml</dt>
              <dd className="font-semibold">{eur(pricePer100ml(p))}</dd>
            </div>
            <div className="rounded-xl bg-stone-50 p-3">
              <dt className="text-xs text-stone-500">Coût / mois*</dt>
              <dd className="font-semibold">{eur(monthlyCost(p))}</dd>
            </div>
          </dl>
          <p className="text-xs text-stone-500">
            * Estimation : {usage.ml} ml par application, {usage.label}. Durée ≈ {durationMonths(p).toFixed(1).replace(".", ",")} mois.
          </p>
          <PersonalMatch slug={p.slug} />
        </div>
      </section>
      </DarkBand>

      <AnalysisSummary a={a} />

      <section>
        <h2 className="mb-3 font-serif text-2xl">Composition détaillée</h2>
        <IngredientTable a={a} />
        <details className="mt-3 text-sm text-stone-600">
          <summary className="cursor-pointer">Liste INCI brute</summary>
          <p className="mt-2 rounded-xl bg-white p-3 font-mono text-xs">{p.inci}</p>
        </details>
      </section>

      <Pairings side={productSide(p)} slug={p.slug} />

      <section>
        <h2 className="mb-1 font-serif text-2xl">Alternatives moins chères</h2>
        <p className="mb-3 text-sm text-stone-600">Produits de la même catégorie partageant les mêmes actifs clés, à un prix au 100 ml inférieur.</p>
        {alts.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {alts.map((alt) => {
              const aa = analyzeProduct(alt.product);
              return (
                <Link key={alt.product.slug} href={`/produits/${alt.product.slug}`} className="card flex gap-4 p-4 hover:shadow-md">
                  <ProductThumb category={alt.product.category} brand={alt.product.brand} image={alt.product.image} className="h-16 w-16 shrink-0" />
                  <div className="flex-1">
                    <div className="text-xs uppercase text-stone-500">{alt.product.brand}</div>
                    <div className="font-medium">{alt.product.name}</div>
                    <div className="mt-1 text-xs text-stone-500">
                      Actifs communs : {alt.shared.length ? alt.shared.map((s) => a.highlights.find((h) => h.ingredient!.slug === s)?.ingredient!.name).join(", ") : "—"}
                    </div>
                    <div className="mt-2 flex items-center gap-3 text-sm">
                      <span className="font-semibold">{eur(alt.product.price)}</span>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">−{alt.savingPct} % /100 ml</span>
                      <span className="text-xs text-stone-500">{Math.round(alt.similarity * 100)} % similaire</span>
                      <ScoreBadge score={aa.score} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <p className="card p-5 text-sm text-stone-500">Aucune alternative moins chère et suffisamment proche dans le catalogue.</p>
        )}
      </section>
    </div>
  );
}
