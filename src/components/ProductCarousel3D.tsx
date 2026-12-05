"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { CATEGORIES } from "@/lib/labels";
import { eur, pricePer100ml } from "@/lib/pricing";
import type { Product } from "@/lib/types";
import { brandStyle, ProductVisual } from "./ProductVisual";
import { scoreColor } from "./ui";

type Item = { product: Product; score: number };

const AUTOPLAY_MS = 4200;

/**
 * Carrousel 3D : les flacons sont posés sur un anneau qui tourne.
 * Glisser (souris ou doigt) avec inertie, flèches, clavier, lecture auto en pause au survol.
 */
export function ProductCarousel3D({ items }: { items: Item[] }) {
  const router = useRouter();
  const n = items.length;
  const step = 360 / n;
  const [angle, setAngleState] = useState(0); // rotation de l'anneau, en degrés
  const angleRef = useRef(0);
  const setAngle = useCallback((a: number) => {
    angleRef.current = a;
    setAngleState(a);
  }, []);
  const [radius, setRadius] = useState(260);
  const stage = useRef<HTMLDivElement>(null);
  const anim = useRef<number | null>(null);
  const drag = useRef<{ x: number; start: number; last: number; t: number; v: number; moved: boolean } | null>(null);
  const [paused, setPaused] = useState(false);
  const reduced = useRef(false);

  const active = ((Math.round(-angle / step) % n) + n) % n;
  const cur = items[active];
  const tint = brandStyle(cur.product.brand);

  // Rayon de l'anneau selon la largeur disponible
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = stage.current!;
    // Écartement calculé pour que les flacons voisins ne se chevauchent presque pas
    const ro = new ResizeObserver(() => {
      const itemW = el.clientWidth >= 640 ? 220 : 180;
      setRadius((itemW * 0.82) / Math.sin(Math.PI / Math.max(3, n)) / 2 + itemW * 0.35);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /** Anime l'angle vers une cible avec un ressort amorti. */
  const springTo = useCallback((target: number, v0 = 0) => {
    if (anim.current) cancelAnimationFrame(anim.current);
    let a = angleRef.current;
    let v = v0;
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - prev) / 1000);
      prev = now;
      const k = 90; // raideur
      const c = 17; // amortissement
      v += (-k * (a - target) - c * v) * dt;
      a += v * dt;
      if (Math.abs(a - target) < 0.05 && Math.abs(v) < 0.5) {
        setAngle(target);
        anim.current = null;
        return;
      }
      setAngle(a);
      anim.current = requestAnimationFrame(tick);
    };
    anim.current = requestAnimationFrame(tick);
  }, [setAngle]);

  const goTo = useCallback(
    (index: number) => {
      // Chemin le plus court vers l'élément demandé
      const curIdx = -angleRef.current / step;
      let d = index - curIdx;
      d = ((((d + n / 2) % n) + n) % n) - n / 2;
      springTo(Math.round(curIdx + d) * -step);
    },
    [n, step, springTo],
  );

  const next = useCallback(() => goTo(active + 1), [goTo, active]);
  const prev = useCallback(() => goTo(active - 1), [goTo, active]);

  // Lecture automatique, en pause au survol, pendant un glissé ou onglet caché
  useEffect(() => {
    if (paused || reduced.current) return;
    const t = setInterval(() => !document.hidden && !drag.current && next(), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, next]);

  useEffect(() => () => void (anim.current && cancelAnimationFrame(anim.current)), []);

  const onDown = (e: React.PointerEvent) => {
    if (anim.current) cancelAnimationFrame(anim.current);
    anim.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, start: angleRef.current, last: angleRef.current, t: performance.now(), v: 0, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    const a = d.start + dx * (step / 120);
    const now = performance.now();
    d.v = ((a - d.last) / Math.max(1, now - d.t)) * 1000;
    d.last = a;
    d.t = now;
    setAngle(a);
  };
  const onUp = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    // Inertie : on projette l'élan, puis on se cale sur le flacon le plus proche
    const projected = d.last + d.v * 0.18;
    springTo(Math.round(projected / step) * step, d.v * 0.5);
  };

  return (
    <div
      className="relative select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Halo coloré qui prend la teinte du produit de face */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[38%] h-[70%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-700"
        style={{ background: tint.bg[1], opacity: 0.85 }}
      />

      <div
        ref={stage}
        role="region"
        aria-roledescription="carrousel"
        aria-label="Les compositions les mieux notées"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") next();
          if (e.key === "ArrowLeft") prev();
          if (e.key === "Enter") router.push(`/produits/${cur.product.slug}`);
        }}
        className="relative -mx-4 h-[320px] cursor-grab overflow-x-clip sm:mx-0 touch-pan-y active:cursor-grabbing sm:h-[380px]"
        style={{ perspective: "850px" }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {/* Ombre au sol */}
        <div aria-hidden className="absolute bottom-6 left-1/2 h-6 w-[55%] -translate-x-1/2 rounded-[50%] bg-ink/10 blur-md" />
        <div className="absolute inset-0" style={{ transformStyle: "preserve-3d", transform: `translateZ(${-radius}px) rotateY(${angle}deg)` }}>
          {items.map((it, i) => {
            // Position de ce flacon par rapport à l'avant (0 = de face)
            const rel = ((((i * step + angle) % 360) + 540) % 360) - 180;
            const front = Math.cos((rel * Math.PI) / 180); // 1 devant, -1 derrière
            return (
              <button
                key={it.product.slug}
                type="button"
                tabIndex={-1}
                aria-hidden={i !== active}
                onClick={() => {
                  if (drag.current?.moved) return;
                  if (i === active) router.push(`/produits/${it.product.slug}`);
                  else goTo(i);
                }}
                className="absolute left-1/2 top-1/2 h-[220px] w-[180px] -ml-[90px] -mt-[120px] sm:h-[270px] sm:w-[220px] sm:-ml-[110px] sm:-mt-[145px]"
                style={{
                  transform: `rotateY(${i * step}deg) translateZ(${radius}px) rotateY(${-(i * step + angle)}deg) scale(${0.78 + 0.32 * Math.max(0, front)})`,
                  opacity: Math.max(0, front) ** 1.5 * 0.75 + 0.25 * Math.max(0, front + 0.3),
                  filter: `saturate(${0.6 + 0.4 * Math.max(0, front)}) blur(${Math.max(0, (0.2 - front) * 1.6)}px)`,
                  zIndex: Math.round((front + 1) * 50),
                }}
              >
                <div className="pointer-events-none h-full w-full rounded-[1.3rem] bg-white p-1.5 shadow-[0_22px_40px_-18px_rgba(43,37,34,.45)] ring-1 ring-stone-200/70">
                  <ProductVisual
                    category={it.product.category}
                    brand={it.product.brand}
                    image={it.product.image}
                    sizes="(min-width: 640px) 220px, 180px"
                    className="h-full w-full rounded-[1rem]!"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fiche du produit de face */}
      <div className="relative mt-1 flex items-end justify-between gap-4" aria-live="polite">
        <div key={cur.product.slug} className="fade-up min-w-0">
          <div className="text-xs uppercase tracking-[0.14em] text-stone-500">
            {cur.product.brand} · {CATEGORIES[cur.product.category]}
          </div>
          <Link href={`/produits/${cur.product.slug}`} className="mt-1 block font-serif text-2xl leading-tight hover:text-blush-700">
            {cur.product.name}
          </Link>
          <div className="mt-2 flex items-center gap-3 text-sm text-stone-600">
            <span className={`inline-flex items-center gap-1.5 font-medium ${scoreColor(cur.score).text}`}>
              <span className={`h-2 w-2 rounded-full ${scoreColor(cur.score).bg}`} />
              {cur.score}/100
            </span>
            <span className="font-semibold text-ink">{eur(cur.product.price)}</span>
            <span>{eur(pricePer100ml(cur.product))} / 100 ml</span>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button onClick={prev} aria-label="Produit précédent" className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-stone-200 transition hover:-translate-x-0.5 hover:ring-stone-400">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={next} aria-label="Produit suivant" className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white shadow-sm transition hover:translate-x-0.5">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Repères : un trait par produit, celui de face s'allonge */}
      <div className="mt-4 flex items-center gap-1.5">
        {items.map((it, i) => (
          <button
            key={it.product.slug}
            onClick={() => goTo(i)}
            aria-label={`Voir ${it.product.name}`}
            className="group flex h-6 items-center"
          >
            <span className={`block h-1 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-ink" : "w-3 bg-stone-300 group-hover:bg-stone-400"}`} />
          </button>
        ))}
        <Link href="/produits?sort=score" className="ml-auto inline-flex items-center gap-1 py-2 text-sm text-blush-700 hover:underline">
          Tout le classement <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
