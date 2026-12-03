import { Layers } from "lucide-react";
import Link from "next/link";
import { LEVELS, pairings, type Side } from "@/lib/compat";
import { CATEGORIES } from "@/lib/labels";
import { eur } from "@/lib/pricing";

/** « Avec quoi l'associer ? » : duos gagnants et produits à ne pas mélanger. */
export function Pairings({ side, slug }: { side: Side; slug?: string }) {
  const { ideal, avoid } = pairings(side, slug);
  const testHref = slug ? `/associer?a=${slug}` : "/associer";
  return (
    <section>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-serif text-2xl">Avec quoi l&apos;associer ?</h2>
          <p className="text-sm text-stone-600">Selon les actifs de la composition.</p>
        </div>
        <Link href={testHref} className="btn-ghost py-1.5!"><Layers className="h-4 w-4" /> Tester avec un autre produit</Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { title: "Va très bien avec", list: ideal, empty: "Pas d'association particulièrement recommandée : compatible avec la plupart des soins." },
          { title: "À ne pas utiliser en même temps", list: avoid, empty: "Aucune incompatibilité connue avec les produits du catalogue." },
        ].map((col) => (
          <div key={col.title} className="card p-4">
            <div className="label">{col.title}</div>
            {col.list.length ? (
              <ul className="divide-y divide-stone-100">
                {col.list.slice(0, 5).map((x) => (
                  <li key={x.product.slug} className="py-2">
                    <Link href={`/produits/${x.product.slug}`} className="flex items-start gap-2 hover:underline">
                      <span className="flex-1">
                        <span className="block text-sm font-medium">{x.product.name}</span>
                        <span className="block text-xs text-stone-500">
                          {x.product.brand} · {CATEGORIES[x.product.category]} · {eur(x.product.price)}
                        </span>
                      </span>
                      <span className={`shrink-0 text-xs font-medium ${LEVELS[x.level].cls}`}>{LEVELS[x.level].short}</span>
                    </Link>
                    <p className="mt-0.5 text-xs text-stone-500">{x.reasons[0].tip ?? x.reasons[0].detail}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-stone-500">{col.empty}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
