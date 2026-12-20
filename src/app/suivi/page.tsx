"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CalendarCheck, Info, SlidersHorizontal, Trash2, TrendingUp, TriangleAlert, X } from "lucide-react";
import { EvolutionChart } from "@/components/EvolutionChart";
import { PhotoCapture } from "@/components/PhotoCapture";
import { AddPhotoTile } from "@/components/AddPhotoTile";
import { PhotoCompare } from "@/components/PhotoCompare";
import { useProfile } from "@/components/ProfileProvider";
import { ProductThumb, scoreColor } from "@/components/ui";
import { PRODUCT_BY_SLUG } from "@/data/products";
import { CONCERNS, SKIN_TYPES } from "@/lib/labels";
import {
  advise,
  CHECKIN_EVERY_DAYS,
  CONTEXTS,
  daysBetween,
  EMPTY_TRACKING,
  formatDate,
  globalScore,
  loadTracking,
  METRICS,
  metricsFor,
  saveTracking,
  today,
  type Advice,
  type CheckIn,
  type Context,
  type Metric,
  type Tracking,
} from "@/lib/tracking";
import { PageHero } from "@/components/DarkBand";
import { SuiviTeaser } from "@/components/SuiviTeaser";
import { useAccount } from "@/components/AccountProvider";

const ADVICE_STYLE: Record<Advice["kind"], { icon: typeof Info; cls: string }> = {
  alerte: { icon: TriangleAlert, cls: "border-rose-200 bg-rose-50 text-rose-900" },
  ajuster: { icon: SlidersHorizontal, cls: "border-amber-200 bg-amber-50 text-amber-900" },
  positif: { icon: TrendingUp, cls: "border-emerald-200 bg-emerald-50 text-emerald-900" },
  info: { icon: Info, cls: "border-stone-200 bg-white text-ink" },
};

const REACTIONS: { value: CheckIn["reaction"]; label: string }[] = [
  { value: "aucune", label: "Aucune" },
  { value: "legere", label: "Légère (picotements, quelques rougeurs)" },
  { value: "forte", label: "Forte (brûlures, plaques, boutons inhabituels)" },
];

export default function SuiviPage() {
  const { profile, isSet } = useProfile();
  const account = useAccount();
  const [t, setT] = useState<Tracking>(EMPTY_TRACKING);
  const [loaded, setLoaded] = useState(false);
  const [formOpen, setFormOpenState] = useState(false);
  const [startCamera, setStartCamera] = useState(false);
  // Ouvre le point peau et le fait défiler jusqu'à l'écran (sinon il s'ouvre hors de vue)
  const setFormOpen = (open: boolean, camera = false) => {
    setStartCamera(camera);
    setFormOpenState(open);
    if (open) requestAnimationFrame(() => document.getElementById("point-peau")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const [warning, setWarning] = useState("");

  useEffect(() => {
    setT(loadTracking());
    setLoaded(true);
  }, []);

  const update = (next: Tracking) => {
    if (!saveTracking(next)) {
      setWarning("L'espace de stockage de votre navigateur est plein : supprimez d'anciennes photos.");
      return false;
    }
    setT(next);
    setWarning("");
    return true;
  };

  const metrics = metricsFor(profile);
  const advice = useMemo(() => advise(t, profile), [t, profile]);
  const sorted = [...t.checkIns].sort((a, b) => b.date.localeCompare(a.date));
  const last = sorted[0];
  const daysSince = last ? daysBetween(last.date, today()) : null;
  const due = daysSince == null || daysSince >= CHECKIN_EVERY_DAYS;

  if (!loaded || account.loading) return null;
  if (account.plan === "gratuit") return <SuiviTeaser />;

  if (!isSet) {
    return (
      <PageHero center width="max-w-lg" title="Mon suivi peau" text="Pour suivre l'évolution de votre peau, commencez par votre diagnostic : il ne prend que 2 minutes.">
        <CalendarCheck className="mx-auto mt-6 h-10 w-10 text-blush-200" strokeWidth={1.4} />
        <Link href="/" className="btn mt-6 bg-white text-noir hover:bg-blush-100">Faire mon diagnostic</Link>
      </PageHero>
    );
  }

  return (
    <div className="space-y-8">
      <PageHero
        title="Mon suivi peau"
        text={
          <>
            Peau {SKIN_TYPES[profile.skinType!].toLowerCase()}
            {profile.concerns.length > 0 && <> · {profile.concerns.map((c) => CONCERNS[c].toLowerCase()).join(", ")}</>}
          </>
        }
      >
        <div className="fade-up mt-6 flex flex-wrap gap-2 [animation-delay:.16s]">
          {!formOpen && (
            <button onClick={() => setFormOpen(true)} className="btn bg-white py-2.5! text-noir hover:bg-blush-100">Faire mon point peau</button>
          )}
          <Link href="/" className="btn py-2.5! text-white ring-1 ring-white/25 hover:bg-white/10">Réévaluer mon profil</Link>
        </div>
      </PageHero>

      {warning && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-800">{warning}</p>}

      {!formOpen && due && (
        <div className="card flex flex-wrap items-center gap-4 border-blush-200! bg-blush-100/60! p-5">
          <CalendarCheck className="h-8 w-8 shrink-0 text-blush-700" strokeWidth={1.5} />
          <div className="flex-1">
            <div className="font-medium">{last ? "C'est le moment de faire le point" : "Faites votre premier point peau"}</div>
            <p className="text-sm text-stone-600">
              {last ? `Dernier point il y a ${daysSince} jours. ` : ""}1 minute pour noter votre peau : on ajuste vos conseils selon son évolution.
            </p>
          </div>
          <button onClick={() => setFormOpen(true)} className="btn-primary">Commencer</button>
        </div>
      )}

      {formOpen && (
        <CheckInForm
          startCamera={startCamera}
          metrics={metrics}
          ghost={sorted.find((c) => c.photo)?.photo}
          onCancel={() => setFormOpen(false)}
          onSave={(c) => {
            if (update({ ...t, checkIns: [...t.checkIns.filter((x) => x.date !== c.date), c] })) setFormOpen(false);
          }}
        />
      )}

      {!formOpen && last && (
        <section>
          <h2 className="mb-3 font-serif text-2xl">Mon bilan</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {advice.map((a) => {
              const S = ADVICE_STYLE[a.kind];
              return (
                <div key={a.title} className={`flex gap-3 rounded-2xl border p-4 ${S.cls}`}>
                  <S.icon className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.8} />
                  <div>
                    <div className="font-medium">{a.title}</div>
                    <p className="mt-0.5 text-sm opacity-90">{a.text}</p>
                    {a.action && (
                      <Link href={a.action.href} className="mt-2 inline-block text-sm font-medium underline underline-offset-2">
                        {a.action.label}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="card p-5">
          <h2 className="mb-3 font-serif text-2xl">Mon évolution</h2>
          {t.checkIns.length ? (
            <>
              <EvolutionChart checkIns={t.checkIns} metrics={metrics} />
              {t.checkIns.length === 1 && <p className="mt-2 text-sm text-stone-500">Refaites le point dans {CHECKIN_EVERY_DAYS} jours pour voir votre courbe se dessiner.</p>}
            </>
          ) : (
            <p className="text-sm text-stone-500">Votre courbe apparaîtra après votre premier point peau.</p>
          )}
        </section>

        <section className="card p-5">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-serif text-2xl">Ma routine</h2>
            <Link href="/routine" className="text-sm text-blush-700 hover:underline">{t.routine.length ? "Modifier" : "Créer"}</Link>
          </div>
          {t.routine.length ? (
            <>
              {t.routineStart && <p className="mb-3 text-xs text-stone-500">Commencée le {formatDate(t.routineStart, { day: "numeric", month: "long" })} ({daysBetween(t.routineStart, today())} jours)</p>}
              <ul className="space-y-2">
                {t.routine.map((r) => {
                  const p = PRODUCT_BY_SLUG.get(r.slug);
                  if (!p) return null;
                  return (
                    <li key={r.slug}>
                      <Link href={`/produits/${p.slug}`} className="flex items-center gap-3 rounded-xl p-1.5 hover:bg-stone-50">
                        <ProductThumb category={p.category} brand={p.brand} image={p.image} className="h-11 w-11 shrink-0" />
                        <div>
                          <div className="text-xs text-stone-500">{r.step}</div>
                          <div className="text-sm font-medium leading-tight">{p.name}</div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <p className="text-sm text-stone-500">Aucune routine enregistrée. Créez-en une et cliquez sur « Adopter cette routine » pour relier vos progrès à vos produits.</p>
          )}
        </section>
      </div>

      {sorted.length > 0 && (
        <section className="card p-5">
          <h2 className="mb-3 font-serif text-2xl">Avant / après</h2>
          <PhotoCompare checkIns={t.checkIns} onAdd={formOpen ? undefined : () => setFormOpen(true, true)} />
        </section>
      )}

      {sorted.length > 0 && (
        <section>
          <h2 className="mb-3 font-serif text-2xl">Historique</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((c) => {
              const g = globalScore(c);
              return (
                <div key={c.id} className="card flex gap-3 p-4">
                  {c.photo ? (
                    <img src={c.photo} alt={`Photo du ${formatDate(c.date)}`} className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                  ) : (
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-stone-100">
                      <span className={`text-xl font-semibold ${scoreColor(g).text}`}>{g}</span>
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-medium">{formatDate(c.date, { day: "numeric", month: "long", year: "numeric" })}</div>
                      <button
                        onClick={() => confirmDelete(c) && update({ ...t, checkIns: t.checkIns.filter((x) => x.id !== c.id) })}
                        aria-label="Supprimer ce point"
                        className="text-stone-400 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="text-sm text-stone-600">Note globale {g}/100</div>
                    {c.reaction !== "aucune" && <div className="text-xs text-rose-700">Réaction {c.reaction === "forte" ? "forte" : "légère"}</div>}
                    {c.context.length > 0 && <div className="text-xs text-stone-500">{c.context.map((x) => CONTEXTS[x]).join(" · ")}</div>}
                    {c.note && <p className="mt-1 line-clamp-2 text-xs italic text-stone-500">{c.note}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <p className="text-xs text-stone-500">
        Vos notes et photos sont enregistrées uniquement sur cet appareil, dans ce navigateur. Elles ne sont envoyées nulle part.
      </p>
    </div>
  );
}

function confirmDelete(c: CheckIn) {
  try {
    return window.confirm(`Supprimer le point du ${formatDate(c.date, { day: "numeric", month: "long" })} ?`);
  } catch {
    return true;
  }
}

function CheckInForm({ metrics, ghost, startCamera, onSave, onCancel }: { metrics: Metric[]; ghost?: string; startCamera?: boolean; onSave: (c: CheckIn) => void; onCancel: () => void }) {
  const [camera, setCamera] = useState(!!startCamera);
  const [ratings, setRatings] = useState<Partial<Record<Metric, number>>>({});
  const [reaction, setReaction] = useState<CheckIn["reaction"]>("aucune");
  const [context, setContext] = useState<Context[]>([]);
  const [note, setNote] = useState("");
  const [photo, setPhoto] = useState<string>();
  const complete = metrics.every((m) => ratings[m] != null);

  return (
    <section id="point-peau" className="card scroll-mt-28 space-y-6 p-5 sm:p-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="font-serif text-2xl">Mon point peau du {formatDate(today(), { day: "numeric", month: "long" })}</h2>
          <p className="text-sm text-stone-600">Notez votre peau telle qu&apos;elle est aujourd&apos;hui, sans maquillage.</p>
        </div>
        <button onClick={onCancel} aria-label="Fermer" className="text-stone-400 hover:text-ink">
          <X className="h-5 w-5" />
        </button>
      </div>

      {metrics.map((m) => (
        <div key={m}>
          <div className="mb-2 font-medium">{METRICS[m].question}</div>
          <div className="grid grid-cols-5 gap-1.5">
            {[1, 2, 3, 4, 5].map((v) => (
              <button
                key={v}
                onClick={() => setRatings({ ...ratings, [m]: v })}
                className={`h-11 rounded-xl border-2 text-sm font-medium transition ${
                  ratings[m] === v ? "border-blush-600 bg-blush-600 text-white" : "border-stone-200 bg-white hover:border-blush-200"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="mt-1 flex justify-between text-xs text-stone-500">
            <span>{METRICS[m].low}</span>
            <span>{METRICS[m].high}</span>
          </div>
        </div>
      ))}

      <div>
        <div className="mb-2 font-medium">Votre peau a-t-elle réagi à un produit ?</div>
        <div className="flex flex-wrap gap-2">
          {REACTIONS.map((r) => (
            <button key={r.value} onClick={() => setReaction(r.value)} className={reaction === r.value ? "chip-on" : "chip-off"}>{r.label}</button>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 font-medium">Quelque chose a changé ces derniers jours ?</div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(CONTEXTS) as Context[]).map((c) => (
            <button
              key={c}
              onClick={() => setContext(context.includes(c) ? context.filter((x) => x !== c) : [...context, c])}
              className={context.includes(c) ? "chip-on" : "chip-off"}
            >
              {CONTEXTS[c]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col">
          <label htmlFor="note" className="label">Une remarque (facultatif)</label>
          <textarea id="note" className="input h-60 resize-none rounded-2xl! p-4! leading-relaxed" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ex. : bouton sur le menton, peau plus douce depuis le nouveau sérum…" />
          <p className="mt-1 text-xs text-stone-500">Ce que vous avez remarqué depuis le dernier point.</p>
        </div>
        <div className="flex flex-col">
          <div className="label">Photo (facultatif)</div>
          <AddPhotoTile
            label="Ma photo du jour"
            hint="Guidée, 10 s"
            preview={photo}
            aspect="h-60"
            onOpen={() => {
              setCamera(true);
              return true;
            }}
          />
          {camera && <PhotoCapture ghost={ghost} onClose={() => setCamera(false)} onPhoto={(p) => { setPhoto(p); setCamera(false); }} />}
          <p className="mt-1 text-xs text-stone-500">{ghost ? "Votre photo précédente s'affiche en transparence pour vous replacer pareil." : "Elle servira de point de départ pour votre avant/après."}</p>
        </div>
      </div>

      <button
        disabled={!complete}
        onClick={() => onSave({ id: `${Date.now()}`, date: today(), ratings, reaction, context, note: note.trim(), photo })}
        className="btn-primary w-full py-3.5! disabled:opacity-40"
      >
        Enregistrer et voir mon bilan
      </button>
      {!complete && <p className="-mt-4 text-center text-xs text-stone-500">Répondez à toutes les questions de notation.</p>}
    </section>
  );
}
