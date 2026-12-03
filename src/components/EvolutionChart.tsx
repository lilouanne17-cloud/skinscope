"use client";

import { useEffect, useRef, useState } from "react";
import { formatDate, globalScore, METRICS, type CheckIn, type Metric } from "@/lib/tracking";

const LINE = "#c2654f"; // blush-600, validé (contraste ≥ 3:1 sur fond blanc)
const H = 240;
const PAD = { l: 36, r: 16, t: 16, b: 28 };

type Series = "global" | Metric;

export function EvolutionChart({ checkIns, metrics }: { checkIns: CheckIn[]; metrics: Metric[] }) {
  const [series, setSeries] = useState<Series>("global");
  const [hover, setHover] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(600);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const list = [...checkIns].sort((a, b) => a.date.localeCompare(b.date));
  const isGlobal = series === "global";
  const points = list
    .map((c) => ({ c, v: isGlobal ? globalScore(c) : c.ratings[series as Metric] }))
    .filter((p): p is { c: CheckIn; v: number } => typeof p.v === "number");
  const [yMin, yMax] = isGlobal ? [0, 100] : [1, 5];
  const ticks = isGlobal ? [0, 25, 50, 75, 100] : [1, 2, 3, 4, 5];

  const iw = w - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;
  const x = (i: number) => PAD.l + (points.length <= 1 ? iw / 2 : (i / (points.length - 1)) * iw);
  const y = (v: number) => PAD.t + ih - ((v - yMin) / (yMax - yMin)) * ih;
  const path = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  const narrow = w < 420;
  const fmt = (v: number) => (isGlobal ? `${v}/100` : `${v}/5`);
  const title = isGlobal ? "Note globale de votre peau" : METRICS[series as Metric].label;

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!points.length) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    let best = 0;
    points.forEach((_, i) => {
      if (Math.abs(x(i) - px) < Math.abs(x(best) - px)) best = i;
    });
    setHover(best);
  };

  const h = hover != null ? points[hover] : null;

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {(["global", ...metrics] as Series[]).map((s) => (
          <button key={s} onClick={() => setSeries(s)} className={series === s ? "chip-on text-xs!" : "chip-off text-xs!"}>
            {s === "global" ? "Note globale" : METRICS[s as Metric].label}
          </button>
        ))}
      </div>
      <div className="text-sm font-medium">{title}</div>
      <div ref={box} className="relative mt-1" style={{ height: H }}>
        {points.length === 0 ? (
          <p className="pt-10 text-center text-sm text-stone-500">Pas encore de donnée pour ce critère.</p>
        ) : (
          <svg width={w} height={H} onPointerMove={onMove} onPointerLeave={() => setHover(null)} className="touch-none">
            {ticks.map((t) => (
              <g key={t}>
                <line x1={PAD.l} x2={w - PAD.r} y1={y(t)} y2={y(t)} stroke="#e7e5e4" strokeWidth="1" />
                <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#78716c">{t}</text>
              </g>
            ))}
            {points.map((p, i) =>
              !narrow || i === 0 || i === points.length - 1 || points.length <= 4 ? (
                <text key={p.c.id} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="#78716c">{formatDate(p.c.date)}</text>
              ) : null,
            )}
            {h && <line x1={x(hover!)} x2={x(hover!)} y1={PAD.t} y2={PAD.t + ih} stroke="#a8a29e" strokeDasharray="3 3" />}
            <path d={path} fill="none" stroke={LINE} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            {points.map((p, i) => (
              <circle key={p.c.id} cx={x(i)} cy={y(p.v)} r={hover === i ? 6 : 4.5} fill={LINE} stroke="#fff" strokeWidth="2" />
            ))}
            {points.length > 1 && (
              <text x={x(points.length - 1)} y={y(points.at(-1)!.v) - 12} textAnchor="end" fontSize="12" fontWeight="600" fill="#2b2522">
                {fmt(points.at(-1)!.v)}
              </text>
            )}
          </svg>
        )}
        {h && (
          <div
            className="pointer-events-none absolute z-10 rounded-lg bg-ink px-2.5 py-1.5 text-xs text-white shadow"
            style={{ left: Math.min(Math.max(x(hover!) - 60, 0), w - 120), top: Math.max(y(h.v) - 52, 0), width: 120 }}
          >
            <div className="opacity-75">{formatDate(h.c.date, { day: "numeric", month: "long" })}</div>
            <div className="font-semibold">{fmt(h.v)}</div>
          </div>
        )}
      </div>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer text-stone-500">Voir les valeurs</summary>
        <table className="mt-2 w-full text-left text-xs">
          <thead className="text-stone-500">
            <tr>
              <th className="py-1 pr-2">Date</th>
              <th className="py-1 pr-2 text-right">Globale</th>
              {metrics.map((m) => (
                <th key={m} className="py-1 pr-2 text-right">{METRICS[m].label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((c) => (
              <tr key={c.id} className="border-t border-stone-100">
                <td className="py-1 pr-2">{formatDate(c.date)}</td>
                <td className="py-1 pr-2 text-right">{globalScore(c)}</td>
                {metrics.map((m) => (
                  <td key={m} className="py-1 pr-2 text-right">{c.ratings[m] ?? "—"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
