"use client";

import { Camera, Image as ImageIcon, Layers, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { compressPhoto, cropToPortrait } from "@/lib/photo";

const TIPS = ["Même endroit, même lumière (face à une fenêtre)", "Sans maquillage, cheveux attachés", "Visage dans l'ovale, regard droit"];

/**
 * Prise de photo guidée pour le suivi : ovale de cadrage et, si elle existe,
 * la photo précédente en transparence pour se replacer exactement pareil.
 */
export function PhotoCapture({ ghost, onPhoto, onClose }: { ghost?: string; onPhoto: (dataUrl: string) => void; onClose: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [failed, setFailed] = useState(false);
  const [shot, setShot] = useState<string | null>(null);
  const [showGhost, setShowGhost] = useState(true);

  useEffect(() => {
    let s: MediaStream | null = null;
    let cancelled = false;
    navigator.mediaDevices
      ?.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false })
      .then((m) => {
        if (cancelled) return m.getTracks().forEach((t) => t.stop());
        s = m;
        setStream(m);
      })
      .catch(() => setFailed(true)) ?? setFailed(true);
    return () => {
      cancelled = true;
      s?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  useEffect(() => {
    if (video.current && stream) video.current.srcObject = stream;
  }, [stream, shot]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const take = () => {
    const v = video.current;
    if (!v || !v.videoWidth) return;
    // Photo enregistrée en miroir, comme l'aperçu : on se reconnaît mieux et les photos restent cohérentes.
    setShot(cropToPortrait(v, v.videoWidth, v.videoHeight, true));
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center overflow-y-auto bg-ink p-4 text-white" role="dialog" aria-modal="true" aria-label="Photo de suivi">
      <div className="flex w-full max-w-sm items-center justify-between">
        <span className="font-serif text-xl">Ma photo du jour</span>
        <button onClick={onClose} aria-label="Fermer" className="-mr-2 p-2 opacity-80 hover:opacity-100"><X className="h-6 w-6" /></button>
      </div>

      <ul className="mt-1 w-full max-w-sm space-y-0.5 text-xs text-white/75 sm:text-sm">
        {TIPS.map((t) => <li key={t}>· {t}</li>)}
      </ul>

      <div className="relative mt-3 aspect-[3/4] h-[min(62dvh,456px)] max-w-full shrink-0 overflow-hidden rounded-2xl bg-black">
        {shot ? (
          <img src={shot} alt="Photo prise" className="h-full w-full object-cover" />
        ) : failed ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-white/80">
            <Camera className="h-10 w-10" strokeWidth={1.3} />
            L&apos;appareil photo n&apos;est pas accessible ici. Choisissez une photo dans votre galerie, en suivant les conseils ci-dessus.
          </div>
        ) : (
          <>
            <video ref={video} autoPlay playsInline muted className="h-full w-full -scale-x-100 object-cover" />
            {ghost && showGhost && <img src={ghost} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35" />}
            <svg viewBox="0 0 300 400" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <mask id="oval">
                  <rect width="300" height="400" fill="white" />
                  <ellipse cx="150" cy="185" rx="95" ry="128" fill="black" />
                </mask>
              </defs>
              <rect width="300" height="400" fill="black" opacity="0.35" mask="url(#oval)" />
              <ellipse cx="150" cy="185" rx="95" ry="128" fill="none" stroke="white" strokeWidth="2" strokeDasharray="6 6" />
            </svg>
            <button
              onClick={take}
              disabled={!stream}
              className="absolute bottom-3 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white/80 bg-white/10 disabled:opacity-40"
              aria-label="Prendre la photo"
            >
              <span className="h-11 w-11 rounded-full bg-white" />
            </button>
          </>
        )}
      </div>

      {ghost && !shot && !failed && (
        <button onClick={() => setShowGhost((v) => !v)} className="mt-2 inline-flex items-center gap-1.5 py-2 text-sm text-white/80">
          <Layers className="h-4 w-4" /> {showGhost ? "Masquer" : "Afficher"} ma photo précédente en transparence
        </button>
      )}

      <div className="mt-3 flex w-full max-w-sm flex-col gap-2">
        {shot ? (
          <div className="flex gap-2">
            <button onClick={() => setShot(null)} className="btn flex-1 border border-white/40"><RotateCcw className="h-4 w-4" /> Reprendre</button>
            <button onClick={() => onPhoto(shot)} className="btn flex-1 bg-white text-ink">Garder cette photo</button>
          </div>
        ) : null}
        <button onClick={() => gallery.current?.click()} className="inline-flex items-center justify-center gap-1.5 py-2 text-sm text-white/80 underline-offset-2 hover:underline">
          <ImageIcon className="h-4 w-4" /> Choisir dans ma galerie
        </button>
        <input
          ref={gallery}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (f) setShot(await compressPhoto(f));
          }}
        />
      </div>
    </div>
  );
}
