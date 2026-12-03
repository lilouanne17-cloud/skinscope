# SkinScope — notes de contexte

SaaS skincare en français, inspiré de Beauty Decoded et SkinSort : annuaire de produits,
analyse de composition INCI, dictionnaire d'ingrédients, alternatives moins chères,
routine optimisée sous budget.

## État (3 déc. 2026)
- En ligne : https://skinscope.vercel.app (Vercel, compte Hobby, déploiement auto à chaque push sur `main`).
- Dépôt : github.com/lilouanne17-cloud/skinscope.
- Catalogue = 42 produits de marques FICTIVES (src/data/products.ts) → à remplacer par de vrais produits avant le référencement Google.
- Google Search Console pas encore configuré (sitemap.xml et robots.txt déjà en place ; il faudra ajouter la balise de vérification Google dans src/app/layout.tsx → metadata.verification.google).
- Un doublon de projet Vercel « skinscop » est à supprimer côté Vercel.

## Parcours
- `/` = questionnaire (7 questions, + test de peau si « je ne sais pas ») → écran d'analyse → diagnostic
  (ingrédients à rechercher/éviter, routine floutée sauf 1er produit) → choix de formule (mensuel/annuel),
  formule recommandée selon les réponses. Inspiré du parcours d'entrée de Beauty Decoded, sans copier textes ni design.
- `/decouvrir` = ancienne page d'accueil. `/abonnement` = récap de formule ; paiement NON branché (Stripe à faire).
- `/analyser` : scan photo de la liste INCI (OCR Tesseract.js dans le navigateur, fichiers auto-hébergés dans public/ocr via scripts/copy-ocr.mjs, lancé en prebuild/predev) + correspondance approximative des noms mal lus.
- `/associer` : jeu de cartes « Puis-je les utiliser ensemble ? » (2 produits via recherche, photo ou liste collée → retournement → verdict). Règles d’ssociation par familles d’ctifs dans src/lib/compat.ts ; bloc « Avec quoi l’ssocier ? » (components/Pairings.tsx) sur fiches produits et /analyser.
- Onglets (ordre voulu par la propriétaire) : Trouver un produit, Créer ma routine, Les ingrédients, Scanner & analyser, Associer mes produits, Abonnements.
- Formules définies dans src/lib/plans.ts (Découverte 0 €, Premium 4,99 €/mois ou 39,99 €/an, Pro 29 €/mois).

## Conventions
- Interface et textes en français. Explications à l'utilisatrice simples, non techniques, étape par étape.
- Stack : Next.js 15 (App Router), React 19, TypeScript, Tailwind v4 (`@utility` dans globals.css, modificateur important en suffixe `!`).
- Vérifier avec `npx tsc --noEmit` et `npx next build` avant de pousser.
