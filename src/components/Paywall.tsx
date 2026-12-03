"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ScanLine, X } from "lucide-react";
import { FREE_SCANS } from "@/lib/plans";
import { PlanPicker } from "./PlanPicker";

/** Fenêtre affichée quand les scans gratuits sont épuisés. */
export function Paywall({ onClose }: { onClose: () => void }) {
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ink/50 p-3 backdrop-blur-sm sm:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="paywall-title">
      <div className="relative mx-auto max-w-4xl rounded-3xl bg-blush-50 p-5 shadow-2xl sm:p-8" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Fermer" className="absolute right-4 top-4 rounded-full p-1 text-stone-500 hover:bg-white hover:text-ink">
          <X className="h-5 w-5" />
        </button>
        <div className="mx-auto mb-6 max-w-lg text-center">
          <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blush-100 text-blush-700">
            <ScanLine className="h-6 w-6" strokeWidth={1.7} />
          </span>
          <h2 id="paywall-title" className="font-serif text-3xl leading-tight sm:text-4xl">
            Vous avez utilisé vos {FREE_SCANS} scans offerts
          </h2>
          <p className="mt-2 text-stone-600">
            Passez à Premium pour scanner tous vos produits en illimité, et recevoir des alertes selon votre peau.
          </p>
        </div>
        <PlanPicker
          title=""
          recommended="premium"
          freeLabel="Rester en Découverte"
          onChoose={(plan, cycle) => (plan === "gratuit" ? onClose() : router.push(`/abonnement?plan=${plan}&cycle=${cycle}`))}
        />
        <p className="mt-4 text-center text-sm text-stone-600">
          Vous pouvez toujours analyser un produit gratuitement en <button onClick={onClose} className="font-medium underline underline-offset-2">collant sa liste d&apos;ingrédients</button>.
        </p>
      </div>
    </div>
  );
}
