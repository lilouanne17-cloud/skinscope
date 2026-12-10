"use client";

import {
  Check,
  CircleCheck,
  CircleDot,
  Contrast,
  Droplet,
  Droplets,
  Feather,
  Flame,
  Grid3x3,
  Palette,
  Sparkles,
  Sun,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { createContext, useContext, type ReactNode } from "react";
import { CONCERNS, SKIN_TYPES } from "@/lib/labels";
import type { Concern, SkinType } from "@/lib/types";

export const SKIN_INFO: Record<SkinType, { icon: LucideIcon; hint: string }> = {
  normale: { icon: CircleCheck, hint: "Ni tiraillements ni brillance" },
  seche: { icon: Droplet, hint: "Tiraille, manque de confort" },
  grasse: { icon: Sun, hint: "Brille, pores visibles" },
  mixte: { icon: Contrast, hint: "Zone T brillante, joues normales" },
  sensible: { icon: Feather, hint: "Rougit ou picote vite" },
};

export const CONCERN_INFO: Record<Concern, { icon: LucideIcon; hint: string }> = {
  acne: { icon: CircleDot, hint: "Boutons, points noirs" },
  rides: { icon: Waves, hint: "Ridules, perte de fermeté" },
  taches: { icon: Palette, hint: "Taches, teint irrégulier" },
  rougeurs: { icon: Flame, hint: "Rougeurs, échauffements" },
  deshydratation: { icon: Droplets, hint: "Peau qui manque d'eau" },
  pores: { icon: Grid3x3, hint: "Pores visibles, grain de peau" },
  eclat: { icon: Sparkles, hint: "Teint fatigué, sans éclat" },
};

/** Fond sombre : les cases s'adaptent (utilisé dans les assistants de « Ma routine »). */
const DarkTone = createContext(false);
export function DarkChoices({ children }: { children: ReactNode }) {
  return <DarkTone.Provider value>{children}</DarkTone.Provider>;
}

/** Case à sélectionner : icône, titre, petite explication, coche quand choisie. */
export function ChoiceCard({
  selected,
  onClick,
  icon: Icon,
  title,
  hint,
  compact,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  icon?: LucideIcon;
  title: ReactNode;
  hint?: ReactNode;
  compact?: boolean;
  children?: ReactNode;
}) {
  const dark = useContext(DarkTone);
  const box = dark
    ? selected
      ? "border-white bg-white text-noir"
      : "border-white/10 bg-white/[0.045] text-white hover:border-white/30 hover:bg-white/[0.08]"
    : selected
      ? "border-ink bg-white shadow-[0_0_0_1px_var(--color-ink)]"
      : "border-stone-200 bg-white hover:border-stone-400";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group relative flex w-full items-center gap-3 rounded-2xl border text-left transition active:scale-[.99] ${compact ? "p-3" : "p-3.5 sm:p-4"} ${box}`}
    >
      {Icon && (
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
            dark
              ? selected ? "bg-blush-100 text-blush-700" : "bg-white/10 text-blush-200"
              : selected ? "bg-ink text-white" : "bg-blush-50 text-blush-700 group-hover:bg-blush-100"
          }`}
        >
          <Icon className="h-5 w-5" strokeWidth={1.7} />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-medium leading-snug">{title}</span>
        {hint && <span className={`mt-0.5 block text-xs leading-snug ${dark && !selected ? "text-white/50" : "text-stone-500"}`}>{hint}</span>}
        {children}
      </span>
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
          selected ? "border-ink bg-ink text-white" : dark ? "border-white/30 text-transparent" : "border-stone-300 text-transparent"
        }`}
        aria-hidden
      >
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
    </button>
  );
}

/** Choix du type de peau (un seul). `allowAll` ajoute « Toutes les peaux ». */
export function SkinPicker({
  value,
  onChange,
  allowAll,
  cols = "sm:grid-cols-2 lg:grid-cols-3",
}: {
  value: SkinType | "" | null;
  onChange: (v: SkinType | "") => void;
  allowAll?: boolean;
  cols?: string;
}) {
  return (
    <div className={`grid gap-2 ${cols}`}>
      {allowAll && <ChoiceCard compact selected={!value} onClick={() => onChange("")} title="Toutes les peaux" hint="Sans tenir compte du type" />}
      {(Object.keys(SKIN_TYPES) as SkinType[]).map((t) => (
        <ChoiceCard
          key={t}
          compact
          selected={value === t}
          onClick={() => onChange(t)}
          icon={SKIN_INFO[t].icon}
          title={`Peau ${SKIN_TYPES[t].toLowerCase()}`}
          hint={SKIN_INFO[t].hint}
        />
      ))}
    </div>
  );
}

/** Choix des préoccupations (plusieurs). */
export function ConcernPicker({
  value,
  onToggle,
  cols = "sm:grid-cols-2 lg:grid-cols-3",
}: {
  value: Concern[];
  onToggle: (c: Concern) => void;
  cols?: string;
}) {
  return (
    <div className={`grid gap-2 ${cols}`}>
      {(Object.keys(CONCERNS) as Concern[]).map((c) => (
        <ChoiceCard
          key={c}
          compact
          selected={value.includes(c)}
          onClick={() => onToggle(c)}
          icon={CONCERN_INFO[c].icon}
          title={CONCERNS[c]}
          hint={CONCERN_INFO[c].hint}
        />
      ))}
    </div>
  );
}
