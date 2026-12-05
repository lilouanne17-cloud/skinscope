import { Baby, Check } from "lucide-react";
import { ProductVisual } from "./ProductVisual";
import Link from "next/link";
import { CONCERNS, FLAGS, PREGNANCY, RATINGS, SKIN_TYPES } from "@/lib/labels";
import type { Analysis } from "@/lib/analyze";
import type { Category, Flag, Rating, SkinType } from "@/lib/types";

export function scoreColor(score: number) {
  if (score >= 80) return { text: "text-emerald-700", bg: "bg-emerald-500", ring: "#10b981" };
  if (score >= 65) return { text: "text-lime-700", bg: "bg-lime-500", ring: "#84cc16" };
  if (score >= 50) return { text: "text-amber-700", bg: "bg-amber-500", ring: "#f59e0b" };
  return { text: "text-rose-700", bg: "bg-rose-500", ring: "#f43f5e" };
}

export function ScoreBadge({ score, size = "sm" }: { score: number; size?: "sm" | "lg" }) {
  const c = scoreColor(score);
  if (size === "lg") {
    const r = 42;
    const circ = 2 * Math.PI * r;
    return (
      <div className="relative h-28 w-28 shrink-0">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r={r} stroke="#eee" strokeWidth="9" fill="none" />
          <circle
            cx="50" cy="50" r={r} stroke={c.ring} strokeWidth="9" fill="none" strokeLinecap="round"
            strokeDasharray={circ} strokeDashoffset={circ * (1 - score / 100)}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-3xl font-semibold ${c.text}`}>{score}</span>
          <span className="text-[10px] uppercase tracking-wider text-stone-500">/ 100</span>
        </div>
      </div>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-xs font-semibold ring-1 ring-stone-200 ${c.text}`}>
      <span className={`h-2 w-2 rounded-full ${c.bg}`} />
      {score}
    </span>
  );
}

export function RatingPill({ rating }: { rating: Rating }) {
  const r = RATINGS[rating];
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${r.cls}`}>{r.label}</span>;
}

export function FlagPill({ flag }: { flag: Flag }) {
  return <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs text-amber-800 ring-1 ring-amber-200">{FLAGS[flag]}</span>;
}

export function ProductThumb({ category, brand, image, className = "", sizes }: { category: Category; brand?: string; image?: string; className?: string; sizes?: string }) {
  return <ProductVisual category={category} brand={brand} image={image} className={className} sizes={sizes} />;
}

export function Meter({ value, label }: { value: number; label: string }) {
  const c = scoreColor(value);
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-stone-600">{label}</span>
        <span className={`font-semibold ${c.text}`}>{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-stone-100">
        <div className={`h-2 rounded-full ${c.bg}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

/** Synthèse d'une analyse INCI : score, points forts, vigilance, compatibilité. */
export function AnalysisSummary({ a }: { a: Analysis }) {
  const flagEntries = Object.entries(a.flags) as [Flag, Analysis["flags"][Flag]][];
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="card flex items-center gap-5 p-5">
        <ScoreBadge score={a.score} size="lg" />
        <div>
          <div className="label">Score composition</div>
          <div className={`font-serif text-2xl ${scoreColor(a.score).text}`}>{a.label}</div>
          <p className="mt-1 text-xs text-stone-500">
            {a.recognized}/{a.items.length} ingrédients reconnus
          </p>
        </div>
      </div>

      <div className="card p-5">
        <div className="label">Points forts</div>
        {a.highlights.length ? (
          <ul className="space-y-1 text-sm">
            {a.highlights.slice(0, 6).map((h) => (
              <li key={h.ingredient!.slug} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                <Link href={`/ingredients/${h.ingredient!.slug}`} className="hover:underline">
                  {h.ingredient!.name}
                </Link>
                <span className="text-xs text-stone-500">#{h.position}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-stone-500">Aucun actif notable identifié.</p>
        )}
        {a.concerns.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {a.concerns.map((c) => (
              <span key={c} className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-800">
                {CONCERNS[c]}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="card p-5">
        <div className="label">Points de vigilance</div>
        <ul className="space-y-1.5 text-sm">
          {flagEntries.map(([f, items]) => (
            <li key={f} className="flex flex-wrap items-center gap-2">
              <FlagPill flag={f} />
              <span className="text-xs text-stone-500">{items!.map((i) => i.ingredient!.name).join(", ")}</span>
            </li>
          ))}
          {a.comedogenic.length > 0 && (
            <li className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs text-rose-800 ring-1 ring-rose-200">Comédogène</span>
              <span className="text-xs text-stone-500">{a.comedogenic.map((i) => i.ingredient!.name).join(", ")}</span>
            </li>
          )}
          <li className={`text-xs ${a.pregnancy === "ok" ? "text-emerald-700" : a.pregnancy === "eviter" ? "text-rose-700" : "text-amber-700"}`}>
            <Baby className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />
            {PREGNANCY[a.pregnancy]}
          </li>
          {!flagEntries.length && !a.comedogenic.length && (
            <li className="text-sm text-emerald-700">Sans parfum, allergène ni ingrédient controversé détecté.</li>
          )}
        </ul>
      </div>

      <div className="card p-5 md:col-span-3">
        <div className="label">Compatibilité par type de peau</div>
        <div className="grid gap-4 sm:grid-cols-5">
          {(Object.keys(SKIN_TYPES) as SkinType[]).map((t) => (
            <Meter key={t} label={SKIN_TYPES[t]} value={a.compat[t]} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function IngredientTable({ a }: { a: Analysis }) {
  return (
    <div className="card overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-stone-50 text-left text-xs uppercase tracking-wide text-stone-500">
          <tr>
            <th className="px-4 py-2">#</th>
            <th className="px-4 py-2">Ingrédient</th>
            <th className="hidden px-4 py-2 md:table-cell">Fonction</th>
            <th className="px-4 py-2">Note</th>
            <th className="hidden px-4 py-2 sm:table-cell" title="Comédogénicité / Irritation (0–5)">Comédo. / Irrit.</th>
          </tr>
        </thead>
        <tbody>
          {a.items.map((it) => {
            const i = it.ingredient;
            return (
              <tr key={it.position} className="border-t border-stone-100 align-top">
                <td className="px-4 py-2.5 text-stone-400">{it.position}</td>
                <td className="px-4 py-2.5">
                  {i ? (
                    <Link href={`/ingredients/${i.slug}`} className="group">
                      <div className="font-medium group-hover:underline">{i.name}</div>
                      <div className="text-xs text-stone-500">
                        {it.raw}
                        {it.corrected && <span className="ml-1 text-amber-700">(lu approximativement)</span>}
                      </div>
                    </Link>
                  ) : (
                    <>
                      <div className="font-medium">{it.raw}</div>
                      <div className="text-xs text-stone-500">Non référencé dans la base</div>
                    </>
                  )}
                  {i && i.flags.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1">
                      {i.flags.map((f) => (
                        <FlagPill key={f} flag={f} />
                      ))}
                    </div>
                  )}
                </td>
                <td className="hidden px-4 py-2.5 text-stone-600 md:table-cell">{i?.functions.join(", ") ?? "—"}</td>
                <td className="px-4 py-2.5">{i ? <RatingPill rating={i.rating} /> : <span className="text-xs text-stone-400">—</span>}</td>
                <td className="hidden px-4 py-2.5 sm:table-cell">
                  {i ? (
                    <span className="text-xs">
                      <span className={i.comedogenic >= 3 ? "font-semibold text-rose-600" : "text-stone-600"}>{i.comedogenic}</span>
                      {" / "}
                      <span className={i.irritancy >= 3 ? "font-semibold text-rose-600" : "text-stone-600"}>{i.irritancy}</span>
                    </span>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
