"use client";


import { useEffect, useState } from "react";
import { recordScan, resetScans, scansLeft } from "@/lib/quota";
import { Paywall } from "./Paywall";
import { AddPhotoTile } from "./AddPhotoTile";
import { extractInci, prepareImage } from "@/lib/ocr";

type State = { kind: "idle" } | { kind: "reading"; progress: number; label: string } | { kind: "error"; message: string };

export function InciScanner({ onText, compact = false }: { onText: (text: string, photo?: string) => void; compact?: boolean }) {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [preview, setPreview] = useState<string | null>(null);
  const [left, setLeft] = useState<number>(Infinity);
  const [paywall, setPaywall] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("reinitialiser-scans")) resetScans();
    setLeft(scansLeft());
  }, []);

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
        if (data.text.trim()) onText(data.text.trim(), URL.createObjectURL(file));
        return;
      }
      recordScan();
      setLeft(scansLeft());
      setState({ kind: "idle" });
      // Copie de la photo pour l'appelant (ex. carte d'association), indépendante de l'aperçu interne
      onText(inci, URL.createObjectURL(file));
    } catch {
      setState({ kind: "error", message: "La lecture a échoué. Vérifiez votre connexion internet puis réessayez." });
    }
  };

  const busy = state.kind === "reading";
  const progress = state.kind === "reading" ? state.progress : undefined;
  /** Scans offerts épuisés : on montre les abonnements au lieu d'ouvrir le sélecteur. */
  const guard = () => {
    if (scansLeft() <= 0) {
      setPaywall(true);
      return true;
    }
    return false;
  };
  const quota =
    left === Infinity ? null : (
      <p className={`mt-2 text-xs ${left === 0 ? "font-medium text-blush-700" : "text-stone-500"}`}>
        {left === 0 ? "Scans offerts épuisés · scans illimités avec Premium" : left === 1 ? "Dernier scan offert" : `${left} scans offerts`}
      </p>
    );
  const status = (
    <>
      {paywall && <Paywall onClose={() => setPaywall(false)} />}
      {state.kind === "reading" && <p className="mt-2 text-xs text-stone-600">{state.label}</p>}
      {state.kind === "error" && <p className="mt-2 text-sm text-rose-700">{state.message}</p>}
    </>
  );
  if (compact) {
    return (
      <div>
        <AddPhotoTile label="Ajouter une photo" hint="Liste d'ingrédients" preview={preview} busy={busy} progress={progress} onOpen={guard} onFile={handle} />
        {quota}
        {status}
      </div>
    );
  }
  return (
    <div className="rounded-2xl border border-blush-200 bg-blush-50 p-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <AddPhotoTile
          label="Ajouter une photo"
          hint="Appareil photo ou galerie"
          preview={preview}
          busy={busy}
          progress={progress}
          onOpen={guard}
          onFile={handle}
          className="sm:w-48! sm:shrink-0"
        />
        <div className="min-w-0 flex-1">
          <div className="font-medium">Scanner un produit</div>
          <p className="text-sm text-stone-600">Prenez en photo la liste d&apos;ingrédients au dos de l&apos;emballage : on la lit pour vous.</p>
          <p className="mt-2 text-xs text-stone-500">
            Photo nette, bien éclairée, sans reflet, liste à plat. La photo est lue sur votre appareil et n&apos;est envoyée nulle part.
          </p>
          {quota}
          {status}
        </div>
      </div>
    </div>
  );
}
