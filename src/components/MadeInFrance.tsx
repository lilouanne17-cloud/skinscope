import { Lock, Server } from "lucide-react";

/** Petit drapeau tricolore, dessiné (pas d'emoji). */
export function FrenchFlag({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`inline-flex h-3 w-[18px] shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/10 ${className}`}>
      <span className="flex-1 bg-[#002395]" />
      <span className="flex-1 bg-white" />
      <span className="flex-1 bg-[#ED2939]" />
    </span>
  );
}

/** Bandeau de confiance : site français, données en Europe, paiement sécurisé. */
export function TrustStrip({ dark = false }: { dark?: boolean }) {
  const muted = dark ? "text-white/65" : "text-stone-600";
  const items = [
    { icon: <FrenchFlag />, text: "Conçu et développé en France" },
    { icon: <Server className="h-4 w-4" strokeWidth={1.7} />, text: "Données hébergées dans l'Union européenne" },
    { icon: <Lock className="h-4 w-4" strokeWidth={1.7} />, text: "Paiement sécurisé par Stripe" },
  ];
  return (
    <ul className={`flex flex-col items-center gap-x-8 gap-y-3 text-sm sm:flex-row sm:flex-wrap sm:justify-center ${muted}`}>
      {items.map((it) => (
        <li key={it.text} className="flex items-center gap-2.5">
          {it.icon}
          {it.text}
        </li>
      ))}
    </ul>
  );
}
