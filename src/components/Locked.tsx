import { Lock } from "lucide-react";

/** Ligne de routine verrouillée : l'étape est visible, le produit et son prix ne sont pas dans la page. */
export function LockedPick({ index, step, moment, compact }: { index?: number; step: string; moment?: string; compact?: boolean }) {
  return (
    <div className={`flex items-center gap-3 rounded-2xl border border-dashed border-stone-300 bg-stone-50/80 ${compact ? "p-3" : "p-4 sm:gap-4"}`}>
      {index != null && <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-200 text-sm text-stone-600">{index}</span>}
      <span className={`flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-stone-200 to-stone-100 text-stone-500 ${compact ? "h-12 w-12" : "h-14 w-14"}`}>
        <Lock className="h-5 w-5" strokeWidth={1.8} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-xs text-stone-500">{step}{moment ? ` · ${moment}` : ""}</div>
        <div className="mt-1.5 h-3 w-2/3 rounded-full bg-stone-200" />
        <div className="mt-1.5 h-2.5 w-1/3 rounded-full bg-stone-200/80" />
      </div>
      {!compact && <div className="h-4 w-14 shrink-0 rounded-full bg-stone-200" />}
    </div>
  );
}

/** Ligne de texte masquée (contenu réservé à Premium, absent de la page). */
export function LockedLine({ wide = false }: { wide?: boolean }) {
  return (
    <div className="flex items-center gap-2 py-1.5">
      <Lock className="h-3.5 w-3.5 shrink-0 text-stone-400" strokeWidth={2} />
      <div className={`h-3 rounded-full bg-stone-200 ${wide ? "w-3/4" : "w-1/2"}`} />
    </div>
  );
}
