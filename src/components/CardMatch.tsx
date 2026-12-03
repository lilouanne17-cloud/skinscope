"use client";

import { ArrowRight, Camera, ClipboardPaste, Layers, RotateCcw, ScanLine, Search } from "lucide-react";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PRODUCTS, PRODUCT_BY_SLUG } from "@/data/products";
import { analyzeInci, norm } from "@/lib/analyze";
import { compatibility, familiesOf, FAMILY_LABEL, LEVELS, productSide, type Side } from "@/lib/compat";
import { CATEGORIES } from "@/lib/labels";
import { eur } from "@/lib/pricing";
import { InciScanner } from "./InciScanner";
import { ProductThumb } from "./ui";

type Slot = { kind: "empty" } | { kind: "product"; slug: string } | { kind: "inci"; name: string; inci: string };

function slotSide(s: Slot): Side | null {
  if (s.kind === "product") return productSide(PRODUCT_BY_SLUG.get(s.slug)!);
  if (s.kind === "inci") return { analysis: analyzeInci(s.inci) };
  return null;
}

function slotName(s: Slot) {
  return s.kind === "product" ? PRODUCT_BY_SLUG.get(s.slug)!.name : s.kind === "inci" ? s.name : "";
}

function initial(slug?: string): Slot {
  return slug && PRODUCT_BY_SLUG.has(slug) ? { kind: "product", slug } : { kind: "empty" };
}

export function CardMatch({ initialA, initialB }: { initialA?: string; initialB?: string }) {
  const [slots, setSlots] = useState<[Slot, Slot]>([initial(initialA), initial(initialB)]);
  const [flipped, setFlipped] = useState(false);
  const sides = slots.map(slotSide);
  const ready = sides[0] && sides[1];
  const result = useMemo(() => (sides[0] && sides[1] ? compatibility(sides[0], sides[1]) : null), [slots]); // eslint-disable-line react-hooks/exhaustive-deps

  const setSlot = (i: 0 | 1, s: Slot) => {
    setFlipped(false);
    setSlots((cur) => (i === 0 ? [s, cur[1]] : [cur[0], s]));
  };

  const lv = result ? LEVELS[result.level] : null;

  return (
    <div className="mx-auto mt-8 max-w-3xl">
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 sm:gap-6">
        {([0, 1] as const).map((i) => (
          <div key={i} className={i === 1 ? "order-3" : ""}>
            <div style={{ perspective: "1400px" }}>
              <div
                className="relative h-[430px] w-full"
                style={{
                  transformStyle: "preserve-3d",
                  transition: "transform 0.8s cubic-bezier(.3,1.4,.5,1)",
                  transitionDelay: flipped ? `${i * 0.25}s` : "0s",
                  transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                {/* Recto : choix du produit */}
                <div className="card absolute inset-0 flex flex-col overflow-hidden p-4" style={{ backfaceVisibility: "hidden" }}>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="label mb-0!">Carte {i + 1}</span>
                    {slots[i].kind !== "empty" && (
                      <button onClick={() => setSlot(i, { kind: "empty" })} className="text-xs text-stone-500 hover:underline">Changer</button>
                    )}
                  </div>
                  <CardFront slot={slots[i]} onPick={(s) => setSlot(i, s)} />
                </div>
                {/* Verso : verdict */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl p-5 text-center text-white shadow-lg ${lv?.bg ?? "bg-stone-400"}`}
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  {i === 0 ? (
                    <>
                      {lv && <lv.icon className="h-20 w-20" strokeWidth={1.4} />}
                      <div className="mt-3 font-serif text-3xl leading-tight">{lv?.label}</div>
                    </>
                  ) : (
                    <>
                      <div className="text-sm uppercase tracking-wide opacity-80">Le conseil</div>
                      <p className="mt-3 text-lg font-medium leading-snug">{result?.reasons[0].tip ?? result?.reasons[0].detail}</p>
                    </>
                  )}
                  <div className="mt-6 text-xs opacity-80">
                    {slotName(slots[0])} + {slotName(slots[1])}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="order-2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow ring-1 ring-stone-200">+</div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {!flipped ? (
          <button disabled={!ready} onClick={() => setFlipped(true)} className="btn-primary px-8! py-3.5! text-base! disabled:opacity-40">
            <Layers className="h-5 w-5" /> Retourner les cartes
          </button>
        ) : (
          <>
            <button onClick={() => setFlipped(false)} className="btn-ghost"><RotateCcw className="h-4 w-4" /> Revoir les produits</button>
            <button onClick={() => { setFlipped(false); setSlots([{ kind: "empty" }, { kind: "empty" }]); }} className="btn-primary">Tester deux autres produits</button>
          </>
        )}
      </div>
      {!ready && <p className="mt-2 text-center text-sm text-stone-500">Choisissez un produit sur chaque carte.</p>}

      {flipped && result && (
        <div className="mt-8 space-y-3">
          <h2 className="font-serif text-2xl">Pourquoi ?</h2>
          {result.reasons.map((r) => (
            <div key={r.title} className="card flex gap-3 p-4">
              <LevelIcon level={r.level} />
              <div>
                <div className="font-medium">
                  {r.title} <span className={`ml-1 text-xs ${LEVELS[r.level].cls}`}>· {LEVELS[r.level].short}</span>
                </div>
                <p className="text-sm text-stone-600">{r.detail}</p>
                {r.tip && <p className="mt-1 flex gap-1.5 text-sm font-medium text-ink"><ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-blush-600" />{r.tip}</p>}
              </div>
            </div>
          ))}
          <p className="text-xs text-stone-500">Conseils indicatifs basés sur les actifs détectés. En cas de traitement dermatologique, demandez l&apos;avis de votre médecin.</p>
        </div>
      )}
    </div>
  );
}

function CardFront({ slot, onPick }: { slot: Slot; onPick: (s: Slot) => void }) {
  const [mode, setMode] = useState<"chercher" | "photo" | "coller">("chercher");
  const [q, setQ] = useState("");
  const [paste, setPaste] = useState("");

  if (slot.kind !== "empty") {
    const p = slot.kind === "product" ? PRODUCT_BY_SLUG.get(slot.slug)! : null;
    const side = slotSide(slot)!;
    const fams = [...familiesOf(side.analysis)];
    return (
      <div className="flex flex-1 flex-col items-center text-center">
        {p ? <ProductThumb category={p.category} brand={p.brand} className="h-24 w-24 text-4xl" /> : <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-blush-100"><ScanLine className="h-10 w-10 text-blush-600" strokeWidth={1.4} /></div>}
        {p && <div className="mt-3 text-xs uppercase tracking-wide text-stone-500">{p.brand}</div>}
        <div className="mt-1 font-medium leading-snug">{slotName(slot)}</div>
        {p && <div className="text-xs text-stone-500">{CATEGORIES[p.category]} · {eur(p.price)}</div>}
        <div className="mt-4 flex flex-wrap justify-center gap-1">
          {fams.length ? (
            fams.map((f) => (
              <span key={f} className="rounded-full bg-blush-100 px-2 py-0.5 text-[11px] text-blush-700">{FAMILY_LABEL[f]}</span>
            ))
          ) : (
            <span className="text-xs text-stone-400">Pas d&apos;actif « sensible » détecté</span>
          )}
        </div>
        <p className="mt-auto text-xs text-stone-400">{side.analysis.recognized} ingrédients reconnus</p>
      </div>
    );
  }

  const nq = norm(q);
  const results = nq ? PRODUCTS.filter((p) => norm(`${p.name} ${p.brand}`).includes(nq)).slice(0, 6) : [];

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="mb-3 flex rounded-full bg-stone-100 p-1 text-xs">
        {(["chercher", "photo", "coller"] as const).map((m) => (
          <button key={m} onClick={() => setMode(m)} className={`flex-1 rounded-full py-1.5 ${mode === m ? "bg-white font-medium shadow-sm" : "text-stone-600"}`}>
            <span className="inline-flex items-center gap-1">{m === "chercher" ? <><Search className="h-3.5 w-3.5" /> Chercher</> : m === "photo" ? <><Camera className="h-3.5 w-3.5" /> Photo</> : <><ClipboardPaste className="h-3.5 w-3.5" /> Coller</>}</span>
          </button>
        ))}
      </div>
      {mode === "chercher" && (
        <>
          <input className="input" autoFocus placeholder="Nom ou marque…" value={q} onChange={(e) => setQ(e.target.value)} />
          <ul className="mt-2 min-h-0 flex-1 overflow-auto">
            {results.map((p) => (
              <li key={p.slug}>
                <button onClick={() => onPick({ kind: "product", slug: p.slug })} className="w-full rounded-lg px-2 py-2 text-left hover:bg-stone-50">
                  <span className="block text-sm font-medium">{p.name}</span>
                  <span className="block text-xs text-stone-500">{p.brand}</span>
                </button>
              </li>
            ))}
            {nq && !results.length && <li className="px-2 py-2 text-sm text-stone-500">Introuvable : essayez la photo ou collez la liste.</li>}
          </ul>
        </>
      )}
      {mode === "photo" && (
        <div className="flex flex-1 flex-col justify-center gap-3 text-center">
          <Camera className="mx-auto h-12 w-12 text-blush-600" strokeWidth={1.3} />
          <p className="text-sm text-stone-600">Photographiez la liste d&apos;ingrédients au dos du produit.</p>
          <InciScanner compact onText={(t) => onPick({ kind: "inci", name: "Produit scanné", inci: t })} />
        </div>
      )}
      {mode === "coller" && (
        <div className="flex flex-1 flex-col gap-2">
          <textarea className="input flex-1 font-mono text-xs!" placeholder="Aqua, Glycerin, Retinol…" value={paste} onChange={(e) => setPaste(e.target.value)} />
          <button disabled={!paste.trim()} onClick={() => onPick({ kind: "inci", name: "Ma liste d'ingrédients", inci: paste })} className="btn-primary disabled:opacity-40">
            Valider
          </button>
        </div>
      )}
      <Link href="/produits" className="mt-2 text-center text-xs text-stone-400 hover:underline">Voir le catalogue</Link>
    </div>
  );
}

function LevelIcon({ level }: { level: keyof typeof LEVELS }) {
  const L = LEVELS[level];
  return <L.icon className={`mt-0.5 h-5 w-5 shrink-0 ${L.cls}`} />;
}
