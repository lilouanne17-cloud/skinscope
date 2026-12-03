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

## Prochaine étape
La propriétaire veut modifier le SaaS : « il ne correspond pas exactement à ce que je voudrais ».
Commencer par lui demander précisément ce qui doit changer (fonctions, design, contenu, cible).

## Conventions
- Interface et textes en français. Explications à l'utilisatrice simples, non techniques, étape par étape.
- Stack : Next.js 15 (App Router), React 19, TypeScript, Tailwind v4 (`@utility` dans globals.css, modificateur important en suffixe `!`).
- Vérifier avec `npx tsc --noEmit` et `npx next build` avant de pousser.
