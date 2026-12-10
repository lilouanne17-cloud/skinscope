import { Baby } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INGREDIENTS, INGREDIENT_BY_SLUG } from "@/data/ingredients";
import { PRODUCTS } from "@/data/products";
import { analyzeProduct } from "@/lib/analyze";
import { CONCERNS, FLAGS, PREGNANCY, SKIN_TYPES } from "@/lib/labels";
import { eur } from "@/lib/pricing";
import { RatingPill, ScoreBadge } from "@/components/ui";
import { DarkBand } from "@/components/DarkBand";

export function generateStaticParams() {
  return INGREDIENTS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const i = INGREDIENT_BY_SLUG.get((await params).slug);
  if (!i) return { title: "Ingrédient introuvable" };
  return { title: i.name === i.inci ? i.name : `${i.name} (${i.inci})`, description: i.description.slice(0, 155) };
}

function Scale({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <div className="mb-1 text-xs text-stone-500">{label}</div>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={`h-2.5 flex-1 rounded-full ${n <= value ? (value >= 3 ? "bg-rose-400" : "bg-amber-300") : "bg-stone-200"}`} />
        ))}
      </div>
      <div className="mt-1 text-sm font-medium">{value} / 5</div>
    </div>
  );
}

export default async function IngredientPage({ params }: { params: Promise<{ slug: string }> }) {
  const i = INGREDIENT_BY_SLUG.get((await params).slug);
  if (!i) notFound();
  const products = PRODUCTS.map((p) => ({ p, a: analyzeProduct(p) }))
    .map(({ p, a }) => ({ p, a, pos: a.items.find((it) => it.ingredient?.slug === i.slug)?.position }))
    .filter((x) => x.pos)
    .sort((x, y) => x.p.price - y.p.price);

  return (
    <div className="space-y-8">
      <DarkBand width="max-w-6xl">
      <nav className="text-sm text-white/50">
        <Link href="/ingredients" className="hover:underline">Ingrédients</Link> › {i.name}
      </nav>
      <section className="mt-6 grid gap-6 md:grid-cols-[1fr_300px]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">{i.name}</h1>
            <RatingPill rating={i.rating} />
          </div>
          <p className="mt-2 font-mono text-sm text-white/50">INCI : {i.inci}</p>
          {i.aliases.length > 0 && <p className="text-xs text-white/45">Aussi : {i.aliases.join(", ")}</p>}
          <p className="mt-4 max-w-2xl text-lg text-white/75">{i.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {i.functions.map((f) => (
              <span key={f} className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-white/80 ring-1 ring-white/15">{f}</span>
            ))}
            {i.flags.map((f) => (
              <span key={f} className="rounded-full bg-amber-50 px-2.5 py-1 text-xs text-amber-800 ring-1 ring-amber-200">{FLAGS[f]}</span>
            ))}
          </div>
        </div>
        <div className="card space-y-4 p-5 text-ink">
          <Scale label="Comédogénicité" value={i.comedogenic} />
          <Scale label="Potentiel irritant" value={i.irritancy} />
          <div className="flex items-center gap-1.5 text-sm"><Baby className="h-4 w-4" />{PREGNANCY[i.pregnancy]}</div>
          {i.benefits.length > 0 && (
            <div>
              <div className="label">Bénéfices</div>
              <div className="flex flex-wrap gap-1">
                {i.benefits.map((b) => (
                  <Link key={b} href={`/produits?concern=${b}`} className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-800 hover:underline">{CONCERNS[b]}</Link>
                ))}
              </div>
            </div>
          )}
          {i.avoidFor.length > 0 && (
            <div>
              <div className="label">À limiter pour</div>
              <div className="text-sm text-rose-700">{i.avoidFor.map((t) => `peau ${SKIN_TYPES[t].toLowerCase()}`).join(", ")}</div>
            </div>
          )}
        </div>
      </section>
      </DarkBand>

      <section>
        <h2 className="mb-3 font-serif text-2xl">Produits qui en contiennent ({products.length}) — du moins cher au plus cher</h2>
        {products.length ? (
          <div className="card divide-y divide-stone-100">
            {products.map(({ p, a, pos }) => (
              <Link key={p.slug} href={`/produits/${p.slug}`} className="flex items-center gap-4 px-4 py-3 hover:bg-stone-50">
                <div className="flex-1">
                  <div className="text-xs uppercase text-stone-500">{p.brand}</div>
                  <div className="font-medium">{p.name}</div>
                </div>
                <span className="hidden text-xs text-stone-500 sm:inline">position #{pos}</span>
                <ScoreBadge score={a.score} />
                <span className="w-20 text-right font-semibold">{eur(p.price)}</span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-stone-500">Aucun produit du catalogue ne contient cet ingrédient.</p>
        )}
      </section>
    </div>
  );
}
