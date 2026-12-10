"use client";

import { Crown, FlaskConical, LineChart, Search, Sparkles, UserRound, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Logo } from "./Logo";
import { PromoBanner } from "./PromoBanner";
import { usePathname } from "next/navigation";
import { useAccount } from "./AccountProvider";
import { useProfile } from "./ProfileProvider";
import { SKIN_TYPES } from "@/lib/labels";

const NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/routine", label: "Ma routine", icon: Sparkles },
  { href: "/produits", label: "Produits", icon: Search },
  { href: "/ingredients", label: "Ingrédients", icon: FlaskConical },
  { href: "/suivi", label: "Mon suivi", icon: LineChart },
  { href: "/tarifs", label: "Abonnement", icon: Crown },
];

export function Header() {
  const path = usePathname();
  const dark = true; // en-tête noir sur tout le site
  const { profile, isSet } = useProfile();
  const account = useAccount();
  if (path === "/") {
    // Pendant le questionnaire : en-tête minimal pour ne pas distraire.
    return (
      <>
        <PromoBanner />
        <header className="home-header">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Logo />
            <Link href="/decouvrir" className="skip -mr-2 px-2 py-3 text-sm text-stone-500 hover:opacity-100">Passer</Link>
          </div>
        </header>
      </>
    );
  }
  return (
    <>
    <PromoBanner />
    <header className={`sticky top-0 z-20 border-b backdrop-blur ${dark ? "dark-header border-white/10 bg-noir/95 text-white" : "border-stone-200/70 bg-blush-50/90"}`}>
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between gap-4 pt-3">
          <Logo />
          <div className="flex items-center gap-2">
            <Link href="/profil" className={`whitespace-nowrap ${dark ? "btn bg-white py-1.5! text-noir hover:bg-blush-100" : isSet ? "btn-ghost py-1.5!" : "btn-primary py-1.5!"}`}>
              {isSet ? (
                `Peau ${SKIN_TYPES[profile.skinType!].toLowerCase()}`
              ) : (
                <>
                  <span className="sm:hidden">Mon profil</span>
                  <span className="max-sm:hidden">Mon profil peau</span>
                </>
              )}
            </Link>
            {account.enabled && (
              <Link
                href={account.user ? "/compte" : "/connexion"}
                aria-label={account.user ? "Mon compte" : "Se connecter"}
                className={`relative flex h-10 w-10 items-center justify-center rounded-full border bg-white transition ${
                  path.startsWith("/compte") || path.startsWith("/connexion") ? "border-ink" : "border-stone-300 hover:border-stone-500"
                }`}
              >
                <UserRound className="h-5 w-5" strokeWidth={1.7} />
                {account.user && <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />}
              </Link>
            )}
          </div>
        </div>
        <nav className="-mx-4 flex gap-1 overflow-x-auto px-4 py-2 text-sm [scrollbar-width:none]">
          {NAV.map((n) => {
            const on = path.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={on ? "page" : undefined}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 transition ${
                  on ? "bg-white font-medium text-ink shadow-sm ring-1 ring-stone-200/80" : dark ? "text-white/65 hover:bg-white/10 hover:text-white" : "text-stone-600 hover:bg-white/60 hover:text-ink"
                }`}
              >
                <n.icon className={`h-4 w-4 ${on ? "text-blush-600" : dark ? "text-white/40" : "text-stone-400"}`} strokeWidth={1.8} />
                {n.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
    </>
  );
}
