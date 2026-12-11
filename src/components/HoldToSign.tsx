"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { haptic } from "@/lib/haptic";
import { BottleMark } from "./Logo";

const RINGS = [34, 42, 50, 58, 66];
const R = 74;
const C = 2 * Math.PI * R;

/**
 * Gros bouton rond à maintenir appuyé pour « signer ».
 * Le cercle se remplit, les anneaux s'allument un à un, avec une petite vibration à chaque palier.
 * Si on relâche trop tôt, le cercle se vide doucement.
 */
export function HoldToSign({ onDone, duration = 1700 }: { onDone: () => void; duration?: number }) {
  const [p, setP] = useState(0);
  const [pressed, setPressed] = useState(false);
  const [done, setDone] = useState(false);
  const pRef = useRef(0);
  const raf = useRef(0);
  const tick = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const set = (v: number) => {
    pRef.current = v;
    setP(v);
  };

  const begin = () => {
    if (done) return;
    setPressed(true);
    haptic();
    cancelAnimationFrame(raf.current);
    const t0 = performance.now() - pRef.current * duration;
    tick.current = Math.floor(pRef.current * RINGS.length);
    const loop = (t: number) => {
      const v = Math.min(1, (t - t0) / duration);
      set(v);
      const k = Math.floor(v * RINGS.length);
      if (k > tick.current && v < 1) {
        tick.current = k;
        haptic();
      }
      if (v >= 1) {
        setDone(true);
        setPressed(false);
        if (typeof navigator.vibrate === "function") navigator.vibrate([18, 70, 32]);
        else haptic();
        setTimeout(onDone, 900);
        return;
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
  };

  const end = () => {
    if (done) return;
    setPressed(false);
    cancelAnimationFrame(raf.current);
    const from = pRef.current;
    const t0 = performance.now();
    const back = (t: number) => {
      const v = Math.max(0, from - (t - t0) / 450);
      set(v);
      if (v > 0) raf.current = requestAnimationFrame(back);
    };
    raf.current = requestAnimationFrame(back);
  };

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        data-hold
        aria-label="Maintenir appuyé pour signer"
        onPointerDown={(e) => {
          e.preventDefault();
          (e.currentTarget as HTMLButtonElement).setPointerCapture(e.pointerId);
          begin();
        }}
        onPointerUp={end}
        onPointerCancel={end}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            begin();
          }
        }}
        onKeyUp={(e) => (e.key === " " || e.key === "Enter") && end()}
        className="relative h-48 w-48 touch-none select-none rounded-full outline-offset-8 [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]"
        style={{ transform: `scale(${pressed ? 0.96 : done ? 1.04 : 1})`, transition: "transform .35s cubic-bezier(.3,1.6,.5,1)" }}
      >
        {/* Halo qui grandit avec l'appui */}
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(245,207,197,.55)_0%,rgba(245,207,197,0)_70%)] transition-opacity"
          style={{ transform: `scale(${1 + p * 0.45})`, opacity: 0.25 + p * 0.75 }}
        />
        <svg viewBox="0 0 160 160" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
          <defs>
            <linearGradient id="sign-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f5cfc5" />
              <stop offset="55%" stopColor="#e7a58f" />
              <stop offset="100%" stopColor="#f3d9a4" />
            </linearGradient>
          </defs>
          {/* Anneaux fins qui s'allument du centre vers l'extérieur */}
          {RINGS.map((r, i) => {
            const lit = p * RINGS.length > i;
            return (
              <circle
                key={r}
                cx="80"
                cy="80"
                r={r}
                fill="none"
                stroke={lit ? "url(#sign-grad)" : "rgba(255,255,255,.14)"}
                strokeWidth={lit ? 1.6 : 1}
                strokeDasharray={i % 2 ? "2 5" : undefined}
                style={{ transition: "stroke .25s, stroke-width .25s" }}
              />
            );
          })}
          <circle cx="80" cy="80" r={R} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="3" />
          <circle cx="80" cy="80" r={R} fill="none" stroke="url(#sign-grad)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={`${p * C} ${C}`} />
        </svg>
        <span
          className={`absolute inset-[34%] flex items-center justify-center rounded-full shadow-[0_10px_30px_-8px_rgba(0,0,0,.6)] transition-colors duration-300 ${done ? "bg-blush-200 text-noir" : "bg-white text-noir"}`}
        >
          {done ? <Check className="h-7 w-7" strokeWidth={2.4} /> : <BottleMark className="h-7 w-7" />}
        </span>
      </button>
      <p className="mt-8 text-center text-sm text-white/60" aria-live="polite">
        {done ? "C'est signé. On prépare votre diagnostic." : "Maintenez le doigt sur le cercle pour signer"}
      </p>
    </div>
  );
}
