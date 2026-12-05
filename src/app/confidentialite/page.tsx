export const metadata = {
  title: "Confidentialité",
  description: "Ce que Peausibilité fait de vos données : profil, suivi de peau et photos restent sur votre appareil.",
};

export default function ConfidentialitePage() {
  return (
    <article className="mx-auto max-w-2xl space-y-6 leading-relaxed text-stone-700">
      <h1 className="font-serif text-4xl text-ink">Confidentialité</h1>
      <p>Mis à jour le 4 décembre 2026.</p>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-ink">Vos données restent sur votre appareil</h2>
        <p>
          Vos réponses au questionnaire, votre profil peau, votre suivi et les photos que vous y ajoutez sont enregistrés dans votre
          navigateur. Ils ne sont pas envoyés sur nos serveurs. Si vous changez de téléphone ou videz les données du navigateur, ils
          disparaissent.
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
          Peausibilité n&apos;utilise ni cookie publicitaire, ni outil de mesure d&apos;audience, ni lien sponsorisé. Le site est hébergé par
          Vercel, qui conserve comme tout hébergeur des journaux techniques (adresse IP, pages demandées) pour assurer le service.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-ink">Effacer vos données</h2>
        <p>
          Videz les données de site de skinscope.vercel.app dans les réglages de votre navigateur (sur iPhone : Réglages, Safari,
          Avancé, Données des sites web).
        </p>
      </section>
    </article>
  );
}
