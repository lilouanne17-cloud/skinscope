"use client";

import { HeroLight } from "@/components/HeroLight";
import { Logo } from "@/components/Logo";

// Maquette temporaire (non publiée) : nouvel accueil clair.
export default function Maquette() {
  return (
    <>
      <style>{`header.sticky { display: none !important; } html { background: #f3f0ee; }`}</style>
      <div className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 pt-4">
          <Logo />
          <span className="px-2 py-3 text-sm text-stone-500">Passer</span>
        </div>
      </div>
      <HeroLight onStart={() => {}} />
    </>
  );
}
