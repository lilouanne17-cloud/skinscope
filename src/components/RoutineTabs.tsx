"use client";

import { Droplet, Wind } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type Universe = "peau" | "cheveux";

const ITEMS = [
  { id: "peau" as const, label: "Peau", icon: Droplet },
  { id: "cheveux" as const, label: "Cheveux", icon: Wind },
];

function cls(on: boolean, dark?: boolean) {
  return `inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm transition ${on ? (dark ? "bg-white font-medium text-noir" : "bg-ink font-medium text-white") : dark ? "text-white/65 hover:text-white" : "text-stone-600 hover:text-ink"}`;
}

function Shell({ dark, children }: { dark?: boolean; children: React.ReactNode }) {
  return <div className={`inline-flex rounded-full p-1 ring-1 ${dark ? "bg-white/[0.06] ring-white/15" : "bg-white ring-stone-200"}`}>{children}</div>;
}

/** Bascule Peau / Cheveux par pages : base (peau) et base/cheveux. */
export function UniverseTabs({ base, dark }: { base: string; dark?: boolean }) {
  const path = usePathname();
  const hairOn = path.startsWith(`${base}/cheveux`);
  return (
    <Shell dark={dark}>
      {ITEMS.map((t) => {
        const on = t.id === "cheveux" ? hairOn : !hairOn;
        return (
          <Link key={t.id} href={t.id === "cheveux" ? `${base}/cheveux` : base} aria-current={on ? "page" : undefined} className={cls(on, dark)}>
            <t.icon className="h-4 w-4" strokeWidth={1.8} />
            {t.label}
          </Link>
        );
      })}
    </Shell>
  );
}

/** Même bascule, sans changer de page. */
export function UniverseSwitch({ value, onChange, dark }: { value: Universe; onChange: (v: Universe) => void; dark?: boolean }) {
  return (
    <Shell dark={dark}>
      {ITEMS.map((t) => (
        <button key={t.id} type="button" aria-pressed={value === t.id} onClick={() => onChange(t.id)} className={cls(value === t.id, dark)}>
          <t.icon className="h-4 w-4" strokeWidth={1.8} />
          {t.label}
        </button>
      ))}
    </Shell>
  );
}

/** Bascule Peau / Cheveux en haut de « Ma routine ». */
export function RoutineTabs({ dark }: { dark?: boolean }) {
  return <UniverseTabs base="/routine" dark={dark} />;
}
