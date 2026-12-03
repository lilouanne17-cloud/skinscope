"use client";

import { useRef, useState } from "react";
import { extractInci, prepareImage } from "@/lib/ocr";

type State = { kind: "idle" } | { kind: "reading"; progress: number; label: string } | { kind: "error"; message: string };

export function InciScanner({ onText }: { onText: (text: string) => void }) {
  const camera = useRef<HTMLInputElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<State>({ kind: "idle" });
  const [preview, setPreview] = useState<string | null>(null);

  const handle = async (file?: File) => {
    if (!file) return;
    setPreview((old) => {
      if (old) URL.revokeObjectURL(old);
      return URL.createObjectURL(file);
    });
    setState({ kind: "reading", progress: 0, label: "Préparation de la photo…" });
    try {
      const canvas = await prepareImage(file);
      setState({ kind: "reading", progress: 0.05, label: "Chargement du lecteur de texte…" });
      const { createWorker } = await import("tesseract.js");
      const worker = await createWorker("eng", 1, {
        // Fichiers servis par le site lui-même (voir scripts/copy-ocr.mjs)
        workerPath: "/ocr/worker.min.js",
        corePath: "/ocr/core",
        langPath: "/ocr/lang",
        logger: (m: { status: string; progress: number }) => {
          if (m.status === "recognizing text") setState({ kind: "reading", progress: m.progress, label: "Lecture des ingrédients…" });
        },
      });
      const { data } = await worker.recognize(canvas);
      await worker.terminate();
      const inci = extractInci(data.text);
      if (inci.split(",").length < 3) {
        setState({ kind: "error", message: "Je n'ai pas réussi à lire la liste. Rapprochez-vous, évitez les reflets et cadrez uniquement les ingrédients." });
        if (data.text.trim()) onText(data.text.trim());
        return;
      }
      setState({ kind: "idle" });
      onText(inci);
    } catch {
      setState({ kind: "error", message: "La lecture a échoué. Vérifiez votre connexion internet puis réessayez." });
    }
  };

  const busy = state.kind === "reading";
  return (
    <div className="rounded-2xl border-2 border-dashed border-blush-200 bg-blush-50 p-4">
      <div className="flex flex-wrap items-center gap-3">
        {preview && <img src={preview} alt="Photo de l'emballage" className="h-16 w-16 rounded-lg object-cover" />}
        <div className="min-w-48 flex-1">
          <div className="font-medium">Scanner un produit</div>
          <p className="text-sm text-stone-600">Prenez en photo la liste d&apos;ingrédients au dos de l&apos;emballage.</p>
        </div>
        <button type="button" disabled={busy} onClick={() => camera.current?.click()} className="btn-primary disabled:opacity-50">
          📷 Prendre en photo
        </button>
        <button type="button" disabled={busy} onClick={() => gallery.current?.click()} className="btn-ghost disabled:opacity-50">
          Choisir une photo
        </button>
        <input ref={camera} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => { handle(e.target.files?.[0]); e.target.value = ""; }} />
        <input ref={gallery} type="file" accept="image/*" className="hidden" onChange={(e) => { handle(e.target.files?.[0]); e.target.value = ""; }} />
      </div>
      {state.kind === "reading" && (
        <div className="mt-3">
          <div className="mb-1 flex justify-between text-xs text-stone-600">
            <span>{state.label}</span>
            <span>{Math.round(state.progress * 100)} %</span>
          </div>
          <div className="h-1.5 rounded-full bg-blush-100">
            <div className="h-1.5 rounded-full bg-blush-600 transition-all" style={{ width: `${Math.max(5, state.progress * 100)}%` }} />
          </div>
        </div>
      )}
      {state.kind === "error" && <p className="mt-3 text-sm text-rose-700">{state.message}</p>}
      <p className="mt-2 text-xs text-stone-500">
        Astuce : photo nette, bien éclairée, sans reflet, liste à plat. La photo est lue sur votre appareil et n&apos;est envoyée nulle part.
      </p>
    </div>
  );
}
