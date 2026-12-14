"use client";

import { AlertTriangle, ArrowRight, Barcode, CalendarDays, Camera, Check, Loader2, Plus, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { PRODUCTS } from "@/data/products";
import { HAIR_PRODUCTS } from "@/data/hair-products";
import { HAIR_CATEGORY, hairReport, type HairProduct, type HairReport } from "@/lib/hair";
import { analyzeInci, analyzeProduct, type Analysis } from "@/lib/analyze";
import { haptic } from "@/lib/haptic";
import { CONCERNS, RATINGS } from "@/lib/labels";
import { readInci } from "@/lib/ocr";
import { recordScan, scansLeft } from "@/lib/quota";
import type { Category, Product } from "@/lib/types";
import { usageFor } from "@/lib/usage";
import { Paywall } from "./Paywall";
import { scoreColor } from "./ui";

import type { Universe } from "./RoutineTabs";

export interface Found {
  analysis: Analysis;
  hair?: HairReport;
  hairProduct?: HairProduct;
  name?: string;
  brand?: string;
  image?: string;
  product?: Product;
  category?: Category;
  source: "photo" | "catalogue" | "obf";
}

type Busy = { label: string; progress?: number } | null;

const OBF = "https://world.openbeautyfacts.org/api/v2/product";

/** Code-barres lu sur une photo (fonctionne aussi sur iPhone). */
async function readBarcode(file: File): Promise<string | null> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const scale = Math.min(1, 1400 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
    const { BrowserMultiFormatReader } = await import("@zxing/browser");
    const res = new BrowserMultiFormatReader().decodeFromCanvas(canvas);
    return res.getText();
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function lookup(code: string, mode: Universe): Promise<Found | null> {
  const clean = code.replace(/\D/g, "");
  const hairLocal = HAIR_PRODUCTS.find((p) => p.source.endsWith(`/${clean}`));
  if (hairLocal)
    return { analysis: analyzeInci(hairLocal.inci), hair: hairReport(hairLocal.inci), hairProduct: hairLocal, name: hairLocal.name, brand: hairLocal.brand, image: hairLocal.image, source: "catalogue" };
  const local = PRODUCTS.find((p) => p.source?.endsWith(`/${clean}`));
  if (local) return { analysis: analyzeProduct(local), name: local.name, brand: local.brand, image: local.image, product: local, category: local.category, source: "catalogue" };
  const r = await fetch(`${OBF}/${clean}.json?fields=product_name_fr,product_name,brands,ingredients_text_fr,ingredients_text,ingredients_text_en,image_front_small_url`);
  if (!r.ok) return null;
  const d = (await r.json()) as { status: number; product?: Record<string, string | undefined> };
  const p = d.product;
  const inci = p?.ingredients_text_fr || p?.ingredients_text || p?.ingredients_text_en;
  if (d.status !== 1 || !inci) return null;
  return {
    analysis: analyzeInci(inci),
    hair: mode === "cheveux" ? hairReport(inci) : undefined,
    name: p?.product_name_fr || p?.product_name,
    brand: p?.brands?.split(",")[0],
    image: p?.image_front_small_url,
    source: "obf",
  };
}

/** Deux touches : photo de la liste d'ingrédients, ou code-barres. Puis une fiche express. */
export function ProductScanner({ mode = "peau" }: { mode?: Universe }) {
  const [found, setFound] = useState<Found | null>(null);
  const [busy, setBusy] = useState<Busy>(null);
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [paywall, setPaywall] = useState(false);
  const photoIn = useRef<HTMLInputElement>(null);
  const codeIn = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const show = (f: Found) => {
    setFound(f);
    setError(null);
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const onPhoto = async (file?: File) => {
    if (!file) return;
    setError(null);
    try {
      const { inci } = await readInci(file, (progress, label) => setBusy({ progress, label }));
      if (inci.split(",").length < 3) {
        setError("Je n'ai pas réussi à lire la liste. Rapprochez-vous, évitez les reflets et cadrez uniquement les ingrédients.");
      } else {
        recordScan();
        show({ analysis: analyzeInci(inci), hair: mode === "cheveux" ? hairReport(inci) : undefined, source: "photo" });
      }
    } catch {
      setError("La lecture a échoué. Vérifiez votre connexion internet puis réessayez.");
    }
    setBusy(null);
  };

  const onCode = async (value: string) => {
    if (!value.replace(/\D/g, "")) return;
    setError(null);
    setBusy({ label: "Recherche du produit…" });
    try {
      const f = await lookup(value, mode);
      if (f) show(f);
      else setError("Produit introuvable avec ce code. Prenez plutôt la liste d'ingrédients en photo.");
    } catch {
      setError("La recherche a échoué. Vérifiez votre connexion internet puis réessayez.");
    }
    setBusy(null);
  };

  const onBarcodePhoto = async (file?: File) => {
    if (!file) return;
    setError(null);
    setBusy({ label: "Lecture du code-barres…" });
    const value = await readBarcode(file);
    if (!value) {
      setBusy(null);
      setError("Code-barres illisible. Cadrez-le bien à plat, sans reflet, ou tapez les chiffres en dessous.");
      return;
    }
    setCode(value);
    await onCode(value);
  };

  return (
    <div>
      {paywall && <Paywall onClose={() => setPaywall(false)} />}
      <div className="grid grid-cols-2 gap-3 sm:max-w-xl">
        <ScanKey
          icon={busy?.progress != null ? <Loader2 className="h-7 w-7 animate-spin" /> : <Plus className="h-7 w-7" strokeWidth={1.6} />}
          title="Photo des ingrédients"
          hint={mode === "cheveux" ? "Au dos du flacon" : "Au dos de l'emballage"}
          onClick={() => {
            if (busy) return;
            if (scansLeft() <= 0) return setPaywall(true);
            photoIn.current?.click();
          }}
        />
        <ScanKey
          icon={busy && busy.progress == null ? <Loader2 className="h-7 w-7 animate-spin" /> : <Barcode className="h-7 w-7" strokeWidth={1.6} />}
          title="Code-barres"
          hint="Photo du code"
          onClick={() => !busy && codeIn.current?.click()}
        />
      </div>
      <input ref={photoIn} type="file" accept="image/*" className="hidden" onChange={(e) => { onPhoto(e.target.files?.[0]); e.target.value = ""; }} />
      <input ref={codeIn} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => { onBarcodePhoto(e.target.files?.[0]); e.target.value = ""; }} />

      <form
        onSubmit={(e) => { e.preventDefault(); haptic(); onCode(code); }}
        className="mt-3 flex max-w-xl gap-2"
      >
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          inputMode="numeric"
          aria-label="Code-barres"
          placeholder="Ou tapez les chiffres du code-barres"
          className="input rounded-full! border-white/15! bg-white/[0.07]! px-5! py-3! text-white! placeholder:text-white/40"
        />
        <button className="btn shrink-0 bg-white text-noir hover:bg-blush-100" disabled={!!busy}>OK</button>
      </form>

      {busy && (
        <div className="mt-4 max-w-xl">
          <p className="text-sm text-white/70">{busy.label}</p>
          {busy.progress != null && (
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-blush-200 transition-[width]" style={{ width: `${Math.round(busy.progress * 100)}%` }} />
            </div>
          )}
        </div>
      )}
      {error && <p className="mt-4 max-w-xl rounded-xl bg-white/10 px-4 py-3 text-sm text-blush-100">{error}</p>}
      <p className="mt-4 max-w-xl text-xs text-white/40">
        La photo est lue sur votre appareil. Un code-barres est recherché dans notre catalogue puis sur Open Beauty Facts.
      </p>

      <div ref={resultRef} className="scroll-mt-32">
        {found && (found.hair ? <HairScanResult f={found} r={found.hair} /> : <ScanResult f={found} />)}
      </div>
    </div>
  );
}

function ScanKey({ icon, title, hint, onClick }: { icon: ReactNode; title: string; hint: string; onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <button
      ref={ref}
      onClick={() => { haptic(); onClick(); }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ref.current.style.transform = `perspective(600px) rotateX(${((e.clientY - r.top) / r.height - 0.5) * -14}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 14}deg) translateY(-2px)`;
      }}
      onPointerLeave={() => ref.current && (ref.current.style.transform = "")}
      className="key-3d group flex flex-col items-center justify-center gap-2 rounded-3xl bg-white px-3 py-6 text-center text-ink"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white transition duration-300 group-hover:scale-110">{icon}</span>
      <span className="text-sm font-semibold leading-tight">{title}</span>
      <span className="text-xs text-stone-500">{hint}</span>
    </button>
  );
}

function ScanResult({ f }: { f: Found }) {
  const a = f.analysis;
  const c = scoreColor(a.score);
  const use = usageFor(a, f.category);
  const watch = a.items.filter((it) => it.ingredient && (it.ingredient.rating === "attention" || it.ingredient.rating === "eviter")).slice(0, 4);
  const R = 34;
  const circ = 2 * Math.PI * R;
  return (
    <div className="fade-up mt-8 overflow-hidden rounded-3xl bg-white text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)]">
      <div className="flex items-center gap-4 p-5 sm:p-6">
        {f.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={f.image} alt="" className="h-20 w-20 shrink-0 rounded-2xl bg-stone-50 object-contain ring-1 ring-stone-200" />
        ) : (
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-blush-50 text-blush-700"><Camera className="h-7 w-7" strokeWidth={1.5} /></span>
        )}
        <div className="min-w-0 flex-1">
          {f.brand && <div className="text-xs uppercase tracking-wide text-stone-500">{f.brand}</div>}
          <div className="font-serif text-xl leading-tight">{f.name ?? "Votre produit"}</div>
          <div className="mt-1 text-xs text-stone-500">{a.recognized} ingrédients reconnus sur {a.items.length}</div>
        </div>
        <div className="relative h-20 w-20 shrink-0" aria-label={`Note de composition : ${a.score} sur 100`}>
          <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
            <circle cx="40" cy="40" r={R} fill="none" stroke="#f0eeec" strokeWidth="7" />
            <circle cx="40" cy="40" r={R} fill="none" strokeWidth="7" strokeLinecap="round" stroke={c.ring} strokeDasharray={`${(a.score / 100) * circ} ${circ}`} className="transition-[stroke-dasharray] duration-700" />
          </svg>
          <span className={`absolute inset-0 flex flex-col items-center justify-center font-semibold ${c.text}`}>
            <span className="text-xl leading-none">{a.score}%</span>
            <span className="mt-0.5 text-[10px] font-normal text-stone-500">positif</span>
          </span>
        </div>
      </div>

      <div className="grid gap-px bg-stone-100 sm:grid-cols-2">
        <Block icon={<Sparkles className="h-4 w-4" />} title="Efficace sur">
          {a.concerns.length ? (
            <div className="flex flex-wrap gap-1.5">
              {a.concerns.map((k) => (
                <span key={k} className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">{CONCERNS[k]}</span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-stone-600">Pas d&apos;actif ciblé repéré : c&apos;est plutôt un soin de base.</p>
          )}
        </Block>
        <Block icon={<CalendarDays className="h-4 w-4" />} title="Quand l'appliquer">
          <div className="font-medium">{use.when}</div>
          <div className="text-sm text-stone-600">{use.often}</div>
          <ul className="mt-2 space-y-1">
            {use.notes.map((n) => (
              <li key={n} className="flex gap-1.5 text-xs text-stone-600"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blush-600" />{n}</li>
            ))}
          </ul>
        </Block>
        <Block icon={<Check className="h-4 w-4" />} title="Les ingrédients importants">
          {a.highlights.length ? (
            <ul className="space-y-2">
              {a.highlights.slice(0, 5).map((h) => (
                <li key={h.ingredient!.slug}>
                  <Link href={`/ingredients/${h.ingredient!.slug}`} className="text-sm font-medium hover:underline">{h.ingredient!.name}</Link>
                  <p className="text-xs text-stone-500">{h.ingredient!.description.split(". ")[0]}.</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-stone-600">Aucun actif notable reconnu.</p>
          )}
        </Block>
        <Block icon={<AlertTriangle className="h-4 w-4" />} title="À surveiller">
          {watch.length ? (
            <ul className="space-y-1.5">
              {watch.map((w) => (
                <li key={w.position} className="flex items-center gap-2 text-sm">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${RATINGS[w.ingredient!.rating].dot}`} />
                  <Link href={`/ingredients/${w.ingredient!.slug}`} className="hover:underline">{w.ingredient!.name}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-stone-600">Rien de particulier à signaler.</p>
          )}
        </Block>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-5 text-xs text-stone-500 sm:px-6">
        <span>{f.source === "obf" ? "Liste d'ingrédients : Open Beauty Facts (ODbL)." : "Des repères généraux, pas un avis médical."}</span>
        {f.product && (
          <Link href={`/produits/${f.product.slug}`} className="inline-flex items-center gap-1 text-sm font-medium text-blush-700 hover:underline">
            Fiche complète <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

function Block({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="bg-white p-5 sm:p-6">
      <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-stone-500">
        <span className="text-blush-600">{icon}</span>
        {title}
      </div>
      {children}
    </div>
  );
}

export function HairScanResult({ f, r }: { f: Found; r: HairReport }) {
  const c = scoreColor(r.douceur);
  const R = 34;
  const circ = 2 * Math.PI * R;
  return (
    <div className="fade-up mt-8 overflow-hidden rounded-3xl bg-white text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)]">
      <div className="flex items-center gap-4 p-5 sm:p-6">
        {f.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={f.image} alt="" className="h-20 w-20 shrink-0 rounded-2xl bg-stone-50 object-contain ring-1 ring-stone-200" />
        ) : (
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-blush-50 text-blush-700"><Camera className="h-7 w-7" strokeWidth={1.5} /></span>
        )}
        <div className="min-w-0 flex-1">
          {f.brand && <div className="text-xs uppercase tracking-wide text-stone-500">{f.brand}</div>}
          <div className="font-serif text-xl leading-tight">{f.name ?? "Votre produit cheveux"}</div>
          <div className="mt-1 text-xs text-stone-500">
            {f.hairProduct ? `${HAIR_CATEGORY[f.hairProduct.category]} · ` : ""}
            {r.count} ingrédients lus
          </div>
        </div>
        <div className="relative h-20 w-20 shrink-0" aria-label={`Douceur de la formule : ${r.douceur} sur 100`}>
          <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
            <circle cx="40" cy="40" r={R} fill="none" stroke="#f0eeec" strokeWidth="7" />
            <circle cx="40" cy="40" r={R} fill="none" strokeWidth="7" strokeLinecap="round" stroke={c.ring} strokeDasharray={`${(r.douceur / 100) * circ} ${circ}`} className="transition-[stroke-dasharray] duration-700" />
          </svg>
          <span className={`absolute inset-0 flex flex-col items-center justify-center font-semibold ${c.text}`}>
            <span className="text-xl leading-none">{r.douceur}%</span>
            <span className="mt-0.5 text-[10px] font-normal text-stone-500">douceur</span>
          </span>
        </div>
      </div>

      <div className="grid gap-px bg-stone-100 sm:grid-cols-2">
        <Block icon={<Sparkles className="h-4 w-4" />} title="Convient plutôt à">
          {r.suits.length ? (
            <div className="flex flex-wrap gap-1.5">
              {r.suits.map((k) => (
                <span key={k} className="rounded-full bg-blush-50 px-2.5 py-1 text-xs font-medium text-blush-700">{k}</span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-stone-600">Une formule classique, sans profil marqué.</p>
          )}
          {r.lessFor.length > 0 && (
            <p className="mt-3 text-xs text-stone-500">Moins adapté : {r.lessFor.join(", ").toLowerCase()}.</p>
          )}
        </Block>
        <Block icon={<Check className="h-4 w-4" />} title="Les points forts">
          {r.good.length ? (
            <ul className="space-y-1.5">
              {r.good.map((g) => (
                <li key={g} className="flex gap-1.5 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-blush-600" />{g}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-stone-600">Rien de particulier repéré.</p>
          )}
        </Block>
        <Block icon={<AlertTriangle className="h-4 w-4" />} title="À surveiller">
          {r.watch.length ? (
            <ul className="space-y-1.5">
              {r.watch.map((w) => (
                <li key={w} className="flex items-start gap-2 text-sm"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#c2486b]" />{w}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-stone-600">Rien de particulier à signaler.</p>
          )}
        </Block>
        <Block icon={<CalendarDays className="h-4 w-4" />} title="Bon à savoir">
          <p className="text-sm text-stone-600">
            {r.flags.sulfate
              ? "Avec un shampooing à sulfates, espacez les lavages si vos longueurs sont sèches, et appliquez-le surtout sur le cuir chevelu."
              : "Sans sulfates, la mousse est plus légère : c'est normal. Un shampooing plus lavant de temps en temps aide si vous utilisez des silicones."}
          </p>
        </Block>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 p-5 text-xs text-stone-500 sm:px-6">
        <span>{f.source === "obf" ? "Liste d'ingrédients : Open Beauty Facts (ODbL)." : "Des repères généraux, pas un avis médical."}</span>
        {f.hairProduct && (
          <Link href={`/produits/cheveux/${f.hairProduct.slug}`} className="inline-flex items-center gap-1 text-sm font-medium text-blush-700 hover:underline">
            Fiche complète <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
