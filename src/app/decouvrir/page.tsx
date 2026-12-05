import { BookOpen, Microscope, ScanLine, Wallet } from "lucide-react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { INGREDIENTS } from "@/data/ingredients";
import { ProductCard } from "@/components/ProductCard";
import { ProductCarousel3D } from "@/components/ProductCarousel3D";
import { analyzeProduct } from "@/lib/analyze";
import { alternativesForProduct } from "@/lib/match";
import { eur, pricePer100ml } from "@/lib/pricing";

const FEATURES = [
  { icon: BookOpen, title: "Annuaire de produits", text: "Filtrez par catégorie, type de peau, préoccupation, ingrédients à éviter… et budget.", href: "/produits" },
  { icon: Microscope, title: "Composition décodée", text: "Chaque ingrédient INCI noté, expliqué, avec comédogénicité et potentiel irritant.", href: "/ingredients" },
  { icon: ScanLine, title: "Analyseur INCI", text: "Collez la liste d'ingrédients de n'importe quel produit : score et alertes en une seconde.", href: "/analyser" },
  { icon: Wallet, title: "Routine sous budget", text: "On compose la meilleure routine pour votre peau sans dépasser votre budget (achat ou mensuel).", href: "/routine" },
];

export default function Home() {
  const ranked = [...PRODUCTS].map((p) => ({ product: p, score: analyzeProduct(p).score })).sort((a, b) => b.score - a.score);
  const top = ranked.slice(0, 4).map((r) => r.product);
  // Carrousel : les mieux notés, une seule référence par catégorie pour varier les flacons
  const seen = new Set<string>();
  const carousel = ranked.filter((r) => !seen.has(r.product.category) && seen.add(r.product.category)).slice(0, 6);
  const dupe = PRODUCTS.map((p) => ({ p, alt: alternativesForProduct(p)[0] }))
    .filter((x) => x.alt)
    .sort((x, y) => y.alt.savingPct * y.alt.similarity - x.alt.savingPct * x.alt.similarity)[0];

  return (
    <div className="space-y-16">
      <section className="grid grid-cols-1 items-center gap-10 pt-6 md:grid-cols-2">
        <div>
          <p className="mb-3 inline-block rounded-full bg-blush-100 px-3 py-1 text-xs font-medium text-blush-700">
            La skincare, sans le marketing
          </p>
          <h1 className="font-serif text-5xl leading-tight tracking-tight">
            Décodez ce que vous mettez <em className="text-blush-600">sur votre peau</em>.
          </h1>
          <p className="mt-4 max-w-md text-stone-600">
            {PRODUCTS.length} produits et {INGREDIENTS.length} ingrédients analysés. Trouvez ce qui convient à votre type de peau, à vos
            préoccupations et à votre budget.
          </p>
          <form action="/produits" className="mt-6 flex max-w-md gap-2">
            <input name="q" aria-label="Rechercher" placeholder="Produit, marque ou ingrédient…" className="input rounded-full! px-4! py-3!" />
            <button className="btn-primary">Chercher</button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <Link href="/produits?max=15" className="chip-off">Moins de 15 €</Link>
            <Link href="/produits?sans=parfum" className="chip-off">Sans parfum</Link>
            <Link href="/produits?peau=grasse" className="chip-off">Peau grasse</Link>
            <Link href="/produits?concern=taches" className="chip-off">Anti-taches</Link>
          </div>
        </div>

        <ProductCarousel3D items={carousel} />
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <Link key={f.href} href={f.href} className="card p-5 transition hover:shadow-md">
            <f.icon className="h-6 w-6 text-blush-600" strokeWidth={1.6} />
            <div className="mt-2 font-medium">{f.title}</div>
            <p className="mt-1 text-sm text-stone-600">{f.text}</p>
          </Link>
        ))}
      </section>

      {dupe && (
        <section className="card p-6">
          <div className="label">Alternative du jour</div>
          <div className="grid grid-cols-2 gap-4">
            {[dupe.p, dupe.alt.product].map((p, i) => (
              <Link key={p.slug} href={`/produits/${p.slug}`} className="rounded-xl bg-stone-50 p-4 hover:bg-stone-100">
                <div className="text-xs text-stone-500">{i === 0 ? "L'original" : "L'alternative"}</div>
                <div className="mt-1 text-xs uppercase text-stone-500">{p.brand}</div>
                <div className="text-sm font-medium">{p.name}</div>
                <div className="mt-2 text-xl font-semibold">{eur(p.price)}</div>
                <div className="text-xs text-stone-500">{eur(pricePer100ml(p))}/100 ml</div>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-sm">
            <span className="font-semibold text-emerald-700">−{dupe.alt.savingPct} %</span> au 100 ml ·{" "}
            {Math.round(dupe.alt.similarity * 100)} % d&apos;actifs en commun
          </p>
        </section>
      )}

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-serif text-3xl">Les compositions les mieux notées</h2>
          <Link href="/produits?sort=score" className="text-sm text-blush-700 hover:underline">Tout voir</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {top.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
