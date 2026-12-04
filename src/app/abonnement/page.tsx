import { Check } from "lucide-react";
import Link from "next/link";
import { PLAN_BY_ID, type PlanId } from "@/lib/plans";
import { eur } from "@/lib/pricing";

export const metadata = { title: "Votre abonnement", robots: { index: false } };

export default async function AbonnementPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const plan = PLAN_BY_ID[(sp.plan as PlanId) ?? "premium"] ?? PLAN_BY_ID.premium;
  const annual = sp.cycle === "annuel" && plan.yearly;
  const free = plan.monthly === 0;

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <h1 className="text-center font-serif text-3xl">Votre abonnement</h1>
      <div className="card p-6">
        <div className="label">Votre formule</div>
        <div className="flex items-baseline justify-between">
          <span className="font-serif text-3xl">{plan.name}</span>
          <span className="text-xl font-semibold">
            {free ? "Gratuit" : annual ? `${eur(plan.yearly!)} / an` : `${eur(plan.monthly)} / mois`}
          </span>
        </div>
        <ul className="mt-4 space-y-1.5 text-sm">
          {plan.features.map((f) => (
            <li key={f} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-600" />{f}</li>
          ))}
        </ul>
      </div>

      {free ? (
        <Link href="/produits?sort=pertinence" className="btn-primary w-full py-3.5!">Accéder à mon espace</Link>
      ) : (
        <div className="card space-y-3 p-6 text-center">
          <p className="font-medium">Le paiement en ligne arrive très bientôt</p>
          <p className="text-sm text-stone-600">
            Votre diagnostic est enregistré. En attendant l&apos;ouverture des abonnements, profitez gratuitement de toutes les fonctionnalités.
          </p>
          <Link href="/routine" className="btn-primary w-full py-3.5!">Voir ma routine complète</Link>
        </div>
      )}
      <p className="text-center text-sm">
        <Link href="/tarifs" className="inline-block py-2 text-stone-500 hover:underline">Comparer les formules</Link>
      </p>
    </div>
  );
}
