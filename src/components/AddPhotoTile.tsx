"use client";

import { Plus, RefreshCw } from "lucide-react";
import { useRef } from "react";

/**
 * Tuile « + » pour ajouter une photo. Sur téléphone, un seul bouton suffit :
 * le système propose lui-même « Prendre une photo » ou « Photothèque ».
 */
export function AddPhotoTile({
  label,
  hint,
  preview,
  busy,
  progress,
  onFile,
  onOpen,
  className = "",
  aspect = "aspect-[4/3]",
}: {
  label: string;
  hint?: string;
  preview?: string | null;
  busy?: boolean;
  /** 0 à 1, affiché pendant la lecture */
  progress?: number;
  onFile?: (file: File) => void;
  /** Remplace l'ouverture du sélecteur (ex. appareil photo guidé, ou fenêtre d'abonnement). Renvoyer false pour ouvrir le sélecteur. */
  onOpen?: () => boolean | void;
  className?: string;
  aspect?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const open = () => {
    if (busy) return;
    if (onOpen && onOpen() !== false) return;
    input.current?.click();
  };

  return (
    <button
      type="button"
      onClick={open}
      aria-label={preview ? `${label} : changer la photo` : label}
      aria-busy={busy}
      className={`group relative isolate flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl text-center transition duration-300 ${aspect} ${
        preview ? "" : "bg-white/70 hover:bg-blush-50 active:scale-[.98]"
      } ${className}`}
    >
      {/* Pointillés dessinés en SVG : plus nets que border-dashed dans les coins arrondis */}
      {!preview && (
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full text-blush-200 transition-colors duration-300 group-hover:text-blush-500">
          <rect x="1" y="1" rx="15" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="7 6" style={{ width: "calc(100% - 2px)", height: "calc(100% - 2px)" }} />
        </svg>
      )}
      {preview ? (
        <>
          <img src={preview} alt="" className="photo-pop absolute inset-0 -z-10 h-full w-full object-cover" />
          {!busy && (
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-ink shadow-sm transition group-hover:bg-white">
              <RefreshCw className="h-3.5 w-3.5 transition duration-500 group-hover:rotate-180" /> Changer
            </span>
          )}
        </>
      ) : (
        <>
          <span className="relative flex h-14 w-14 items-center justify-center">
            {/* Onde qui se propage au survol */}
            <span className="absolute inset-0 rounded-full bg-blush-200 opacity-0 transition duration-500 group-hover:scale-150 group-hover:opacity-0 group-hover:[animation:ripple_1.6s_ease-out_infinite]" />
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-blush-600 text-white shadow-[0_8px_20px_-6px_rgba(194,101,79,.55)] transition duration-300 group-hover:scale-110 group-active:scale-95">
              <Plus className="h-7 w-7 transition duration-300 group-hover:rotate-90" strokeWidth={2.2} />
            </span>
          </span>
          <span className="mt-3 px-3 text-sm font-medium text-ink">{label}</span>
          {hint && <span className="mt-0.5 px-3 text-xs text-stone-500">{hint}</span>}
        </>
      )}

      {busy && (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/75 backdrop-blur-[2px]">
          <span className="h-9 w-9 animate-spin rounded-full border-[3px] border-blush-200 border-t-blush-600" />
          {progress != null && <span className="text-xs font-medium tabular-nums text-ink">{Math.round(progress * 100)} %</span>}
        </span>
      )}

      <input
        ref={input}
        type="file"
        accept="image/*"
        className="hidden"
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (f) onFile?.(f);
        }}
      />
    </button>
  );
}
