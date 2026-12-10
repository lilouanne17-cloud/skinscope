import { PageHero } from "@/components/DarkBand";

export const metadata = {
  title: "Confidentialité",
  description: "Ce que Peaussibility fait de vos données : ce qui reste sur votre appareil, ce que contient votre compte, et comment tout effacer.",
};

export default function ConfidentialitePage() {
  return (
    <article className="mx-auto max-w-2xl space-y-6 leading-relaxed text-stone-700">
      <PageHero width="max-w-2xl" title="Confidentialité" text="Mis à jour le 6 décembre 2026." />

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-ink">Sans compte : tout reste sur votre appareil</h2>
        <p>
          Vos réponses au questionnaire, votre profil peau, votre suivi et les photos que vous y ajoutez sont enregistrés dans votre
          navigateur. Ils ne sont pas envoyés sur nos serveurs. Si vous changez de téléphone ou videz les données du navigateur, ils
          disparaissent.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-ink">Avec un compte</h2>
        <p>
          Votre compte contient votre adresse e-mail, votre mot de passe (chiffré, nous ne pouvons pas le lire), votre profil peau
          (type de peau, préoccupations, précautions) et votre formule d&apos;abonnement. Ces données servent uniquement à vous
          retrouver sur tous vos appareils et à débloquer les fonctions de votre formule.
        </p>
        <p>
          Elles sont hébergées par Supabase sur des serveurs situés dans l&apos;Union européenne. Votre suivi de peau et vos photos
          restent, pour l&apos;instant, uniquement sur votre appareil.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-ink">Le paiement</h2>
        <p>
          Les paiements sont traités par Stripe. Vos coordonnées bancaires sont saisies sur la page sécurisée de Stripe : elles ne
          passent jamais par Peaussibility. Stripe nous transmet seulement l&apos;état de votre abonnement (actif, résilié, date de
          renouvellement).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-ink">Les photos d&apos;emballage</h2>
        <p>
          Quand vous photographiez une liste d&apos;ingrédients, le texte est lu directement sur votre appareil. La photo n&apos;est envoyée
          nulle part.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-ink">Pas de publicité, pas de pisteurs</h2>
        <p>
          Peaussibility n&apos;utilise ni cookie publicitaire, ni outil de mesure d&apos;audience, ni lien sponsorisé. Le seul cookie
          déposé sert à garder votre session ouverte quand vous êtes connectée. Le site est hébergé par Vercel, qui conserve comme
          tout hébergeur des journaux techniques (adresse IP, pages demandées) pour assurer le service.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-ink">Effacer vos données</h2>
        <p>
          Votre compte : page Mon compte, puis « Supprimer mon compte ». Votre abonnement est arrêté et vos données sont effacées
          définitivement. Les factures restent conservées par Stripe, comme la loi l&apos;impose.
        </p>
        <p>
          Les données de votre appareil : videz les données de site de peaussibility.com dans les réglages de votre navigateur (sur
          iPhone : Réglages, Safari, Avancé, Données des sites web).
        </p>
      </section>
    </article>
  );
}
