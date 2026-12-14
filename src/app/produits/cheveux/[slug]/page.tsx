import Link from "next/link";
import { notFound } from "next/navigation";
import { HAIR_PRODUCTS } from "@/data/hair-products";
import { HAIR_CATEGORY, HAIR_CONCERNS, SCALP, TEXTURE, hairReport } from "@/lib/hair";
import { analyzeInci } from "@/lib/analyze";
import { eur } from "@/lib/pricing";
import { DarkBand } from "@/components/DarkBand";
import { HairScanResult } from "@/components/ProductScanner";

const BY_SLUG = new Map(HAIR_PRODUCTS.map((p) => [p.slug, p]));

export function generateStaticParams() {
  return HAIR_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = BY_SLUG.get((await params).slug);
  if (!p) return { title: "Produit introuvable" };
  return {
    title: `${p.name}, ${p.brand}`,
    description: `${p.name} de ${p.brand} : composition lue, douceur de la formule, à qui il convient. ${eur(p.price)}.`,
  };
}

export default async function HairProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = BY_SLUG.get((await params).slug);
  if (!p) notFound();
  const r = hairReport(p.inci);
  const ingredients = p.inci.split(/,(?![^(]*\))/).map((x) => x.trim()).filter(Boolean);

  return (
    <div className="space-y-8">
      <DarkBand width="max-w-6xl">
        <nav className="text-sm text-white/50">
          <Link href="/produits/cheveux" className="hover:underline">Produits cheveux</Link> › {HAIR_CATEGORY[p.category]}
        </nav>
        <section className="mt-6 grid gap-6 md:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-5 sm:flex-row">
            <figure className="shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} className="h-44 w-44 rounded-2xl bg-white object-contain p-2 shadow-lg sm:h-40 sm:w-40" />
              <figcaption className="mt-1.5 text-[11px] leading-tight text-white/45">
                Photo et ingrédients :{" "}
                <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">Open Beauty Facts</a>
                <br />
                licence CC BY-SA
              </figcaption>
            </figure>
            <div>
              <div className="text-sm uppercase tracking-[0.14em] text-blush-200">{p.brand}</div>
              <h1 className="mt-1 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">{p.name}</h1>
              <p className="mt-3 max-w-xl text-white/60">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-white/80 ring-1 ring-white/15">{HAIR_CATEGORY[p.category]}</span>
                {p.category === "shampoing" && p.scalp.map((s) => (
                  <span key={s} className="rounded-full bg-white/10 px-2.5 py-1 text-white/80 ring-1 ring-white/15">Cuir chevelu {SCALP[s].label.toLowerCase()}</span>
                ))}
                {p.concerns.map((c) => (
                  <span key={c} className="rounded-full bg-white/10 px-2.5 py-1 text-white/80 ring-1 ring-white/15">{HAIR_CONCERNS[c].label}</span>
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
            <div className="rounded-xl bg-stone-50 p-3 text-sm">
              <div className="text-xs text-stone-500">Prix au 100 ml</div>
              <div className="font-semibold">{eur((p.price / p.volume) * 100)}</div>
            </div>
            <div className="text-sm text-stone-600">Pour cheveux : {p.hair.map((t) => TEXTURE[t].label.toLowerCase()).join(", ")}</div>
          </div>
        </section>
      </DarkBand>

      <div className="-mt-8">
        <HairScanResult f={{ analysis: analyzeInci(p.inci), hair: r, name: p.name, brand: p.brand, image: p.image, source: "catalogue" }} r={r} />
      </div>

      <section className="card p-5 sm:p-6">
        <h2 className="font-serif text-2xl">Liste des ingrédients</h2>
        <p className="mt-1 text-sm text-stone-500">{ingredients.length} ingrédients, dans l&apos;ordre de l&apos;emballage (du plus au moins concentré).</p>
        <ol className="mt-4 flex flex-wrap gap-1.5">
          {ingredients.map((i, n) => (
            <li key={n} className="rounded-full bg-stone-50 px-2.5 py-1 text-xs text-stone-700 ring-1 ring-stone-200">{i}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
