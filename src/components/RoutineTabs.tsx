"use client";

import { Droplet, Wind } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** Bascule Peau / Cheveux en haut de « Ma routine ». */
export function RoutineTabs() {
  const path = usePathname();
  const tabs = [
    { href: "/routine", label: "Peau", icon: Droplet, on: path === "/routine" },
    { href: "/routine/cheveux", label: "Cheveux", icon: Wind, on: path.startsWith("/routine/cheveux") },
  ];
  return (
    <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-stone-200">
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          aria-current={t.on ? "page" : undefined}
          className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm transition ${t.on ? "bg-ink font-medium text-white" : "text-stone-600 hover:text-ink"}`}
        >
          <t.icon className="h-4 w-4" strokeWidth={1.8} />
          {t.label}
        </Link>
      ))}
    </div>
  );
}
