"use client";

import { ChevronsLeftRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AddPhotoTile } from "./AddPhotoTile";
import { daysBetween, formatDate, globalScore, type CheckIn } from "@/lib/tracking";

/** Avant / après : deux photos superposées, un curseur à glisser pour passer de l'une à l'autre. */
export function PhotoCompare({ checkIns, onAdd }: { checkIns: CheckIn[]; onAdd?: () => void }) {
  const shots = [...checkIns].filter((c) => c.photo).sort((a, b) => a.date.localeCompare(b.date));
  const n = shots.length;
  const [before, setBefore] = useState(0);
  const [after, setAfter] = useState(Math.max(0, n - 1));
  const [picking, setPicking] = useState<"avant" | "apres">("apres");
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  // Quand une photo est ajoutée ou supprimée, on repart de la première et de la dernière.
  useEffect(() => {
    setBefore(0);
    setAfter(Math.max(0, n - 1));
  }, [n]);

  if (n === 0) {
    return (
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        {onAdd && (
          <AddPhotoTile label="Ma première photo" hint="Guidée, 10 s" aspect="aspect-[3/4]" className="w-40! shrink-0" onOpen={() => { onAdd(); return true; }} />
        )}
        <div className="text-sm text-stone-600">
          <p className="font-medium text-ink">Pas encore de photo.</p>
          <p className="mt-1">
            Prenez une photo de votre visage aujourd&apos;hui, puis une autre au prochain point peau : les deux s&apos;afficheront ici, côte à côte,
            avec un curseur pour comparer.
          </p>
        </div>
      </div>
    );
  }

  const A = shots[Math.min(before, n - 1)];
  const B = shots[Math.min(after, n - 1)];

  if (n === 1) {
    return (
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
        <img src={A.photo} alt={`Photo du ${formatDate(A.date)}`} className="aspect-[3/4] w-40 rounded-xl object-cover" />
        {onAdd && (
          <AddPhotoTile label="Photo d'après" hint="Au prochain point" aspect="aspect-[3/4]" className="w-40! shrink-0" onOpen={() => { onAdd(); return true; }} />
        )}
        <p className="text-sm text-stone-600">
          Première photo enregistrée le {formatDate(A.date, { day: "numeric", month: "long" })}. Au prochain point peau, reprenez-en une au même
          endroit et avec la même lumière : l&apos;avant/après apparaîtra ici.
        </p>
      </div>
    );
  }

  const moveTo = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };
  const days = daysBetween(A.date, B.date);
  const delta = globalScore(B) - globalScore(A);

  const pick = (i: number) => {
    if (picking === "avant") {
      setBefore(i);
      if (i >= after) setAfter(Math.min(n - 1, i + 1));
    } else {
      setAfter(i);
      if (i <= before) setBefore(Math.max(0, i - 1));
    }
  };

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,320px)_1fr]">
      <div className="mx-auto w-full max-w-[280px] md:max-w-none">
        <div
          ref={box}
          className="relative aspect-[3/4] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl bg-stone-100"
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            moveTo(e.clientX);
          }}
          onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          <img src={B.photo} alt={`Après, le ${formatDate(B.date)}`} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
          <img
            src={A.photo}
            alt={`Avant, le ${formatDate(A.date)}`}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          />
          <span className="absolute left-2 top-2 rounded-full bg-ink/75 px-2 py-0.5 text-xs text-white">Avant · {formatDate(A.date)}</span>
          <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-xs text-ink">Après · {formatDate(B.date)}</span>
          <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }}>
            <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md">
              <ChevronsLeftRight className="h-5 w-5" />
            </span>
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Glisser entre avant et après"
          className="mt-3 w-full accent-blush-600"
        />
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-stone-50 p-3">
            <div className="text-xs text-stone-500">Écart</div>
            <div className="text-lg font-semibold">{days} jours</div>
          </div>
          <div className="rounded-xl bg-stone-50 p-3">
            <div className="text-xs text-stone-500">Note globale</div>
            <div className="text-lg font-semibold">
              {globalScore(A)} → {globalScore(B)}{" "}
              <span className={`text-sm ${delta > 0 ? "text-emerald-700" : delta < 0 ? "text-rose-700" : "text-stone-500"}`}>
                ({delta > 0 ? "+" : ""}{delta})
              </span>
            </div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-sm font-medium">Toutes mes photos</span>
            <div className="flex rounded-full bg-stone-100 p-1 text-xs">
              {(["avant", "apres"] as const).map((k) => (
                <button key={k} onClick={() => setPicking(k)} className={`rounded-full px-3 py-1.5 max-sm:py-2.5 ${picking === k ? "bg-white font-medium shadow-sm" : "text-stone-600"}`}>
                  Choisir {k === "avant" ? "l'avant" : "l'après"}
                </button>
              ))}
            </div>
          </div>
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]">
            {shots.map((c, i) => {
              const role = i === before ? "Avant" : i === after ? "Après" : null;
              return (
                <button
                  key={c.id}
                  onClick={() => pick(i)}
                  className={`relative w-16 shrink-0 overflow-hidden rounded-lg ring-2 ${role === "Avant" ? "ring-ink" : role === "Après" ? "ring-blush-500" : "ring-transparent"}`}
                  aria-label={`Photo du ${formatDate(c.date)}`}
                  aria-pressed={!!role}
                >
                  <img src={c.photo} alt="" className="aspect-[3/4] w-full object-cover" />
                  <span className="block bg-white py-0.5 text-center text-[11px] text-stone-600">{formatDate(c.date)}</span>
                  {role && <span className={`absolute left-0 top-0 rounded-br-md px-1 text-[10px] text-white ${role === "Avant" ? "bg-ink" : "bg-blush-600"}`}>{role}</span>}
                </button>
              );
            })}
          </div>
        </div>
        <p className="text-xs text-stone-500">
          Une photo ne dit pas tout : la lumière change beaucoup l&apos;aspect de la peau. Comparez des photos prises au même endroit, à la même heure.
        </p>
      </div>
    </div>
  );
}
