"use client";

import { Droplet, Wind } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** Bascule Peau / Cheveux en haut de « Ma routine ». */
export function RoutineTabs({ dark }: { dark?: boolean }) {
  const path = usePathname();
  const tabs = [
    { href: "/routine", label: "Peau", icon: Droplet, on: path === "/routine" },
    { href: "/routine/cheveux", label: "Cheveux", icon: Wind, on: path.startsWith("/routine/cheveux") },
  ];
  return (
    <div className={`inline-flex rounded-full p-1 ring-1 ${dark ? "bg-white/[0.06] ring-white/15" : "bg-white ring-stone-200"}`}>
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          aria-current={t.on ? "page" : undefined}
          className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm transition ${t.on ? (dark ? "bg-white font-medium text-noir" : "bg-ink font-medium text-white") : dark ? "text-white/65 hover:text-white" : "text-stone-600 hover:text-ink"}`}
        >
          <t.icon className="h-4 w-4" strokeWidth={1.8} />
          {t.label}
        </Link>
      ))}
    </div>
  );
}
