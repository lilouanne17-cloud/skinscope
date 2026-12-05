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
- `/` = page d'accueil (components/Welcome.tsx : accroche, bouton « Commencer mon diagnostic », exemple de diagnostic réel tiré du catalogue, 3 étapes) puis questionnaire (Quiz.tsx, phase "intro" → "quiz" ; 7 questions, + test de peau si « je ne sais pas ») → écran d'analyse → diagnostic
  (ingrédients à rechercher/éviter, routine floutée sauf 1er produit) → choix de formule (mensuel/annuel),
  formule recommandée selon les réponses. Inspiré du parcours d'entrée de Beauty Decoded, sans copier textes ni design.
- `/decouvrir` = ancienne page d'accueil. `/abonnement` = récap de formule ; paiement NON branché (Stripe à faire).
- `/analyser` : scan photo de la liste INCI (OCR Tesseract.js dans le navigateur, fichiers auto-hébergés dans public/ocr via scripts/copy-ocr.mjs, lancé en prebuild/predev) + correspondance approximative des noms mal lus.
- `/associer` : jeu de cartes « Puis-je les utiliser ensemble ? » (2 produits via recherche, photo ou liste collée → retournement → verdict). Carte remplie = liste des ingrédients lus (pastilles colorées par note) ; la photo scannée ou la liste collée reste glissée sur le côté de la carte (clic = agrandir). Règles d'association par familles d'actifs dans src/lib/compat.ts ; bloc « Avec quoi l'associer ? » (components/Pairings.tsx) sur fiches produits et /analyser.
- `/suivi` : suivi de la peau. Point peau tous les 14 jours (notes 1–5 par critère selon le profil, réaction, contexte, note, photo compressée), courbe d'évolution, avant/après photo (components/PhotoCompare.tsx : curseur à glisser, frise, choix avant/après, écart de jours et de note), prise de photo guidée (components/PhotoCapture.tsx : caméra frontale, ovale de cadrage, photo précédente en transparence, repli galerie ; toutes les photos recadrées en 3:4 600×800 via src/lib/photo.ts), bilan/conseils (src/lib/tracking.ts → advise), routine adoptée depuis /routine (« Adopter cette routine »). Données en localStorage uniquement (pas de compte) : à migrer vers une base avec comptes utilisateurs.
- Onglets (ordre voulu par la propriétaire) : Trouver un produit, Créer ma routine, Les ingrédients, Scanner & analyser, Associer mes produits, Mon suivi, Abonnements.
- Style : la propriétaire ne veut PAS d'emojis (effet « fait par l'IA »). Icônes = lucide-react ; visuels produits = illustrations SVG de flacons par catégorie/marque (components/ProductVisual.tsx), à remplacer par de vraies photos quand le catalogue sera réel.
- Scans photo : FREE_SCANS = 2 offerts (src/lib/plans.ts), compteur en localStorage (src/lib/quota.ts), puis fenêtre d'abonnement (components/Paywall.tsx, grille partagée components/PlanPicker.tsx). Coller une liste reste gratuit. Remise à zéro pour tests : /analyser?reinitialiser-scans. activePlan() ne passera à premium qu'avec Stripe + comptes.
- Formules définies dans src/lib/plans.ts (Découverte 0 €, Premium 4,99 €/mois ou 39,99 €/an, Pro 29 €/mois).

## Audit qualité (4 déc. 2026, skills web-design-guidelines + anti-ai-slop)
- Fait : titre + description uniques par page (template « %s | SkinScope » dans layout.tsx, layout.tsx par route pour les pages client), favicon app/icon.svg, image de partage app/opengraph-image.tsx, page /confidentialite (vraie : tout reste dans le navigateur, aucun pisteur), zones tactiles ≥ 44 px sur mobile (chips max-sm:min-h-11), filtres repliés sur mobile dans /produits, catégories en défilement horizontal, champs avec aria-label, gris trop clairs (stone-400) remplacés, « Le plus populaire » → « Recommandé » (pas d'utilisatrices réelles : ne pas afficher de fausse preuve sociale).
- Analyse IA des photos de peau : prévue avec Premium (comptes + Stripe), nécessite consentement + mise à jour de /confidentialite (envoi à un serveur), affichage « ce que l'on observe », jamais un diagnostic.
- Reste (nécessite la propriétaire) : mentions légales (identité de l'éditrice, obligatoire en France), CGV avant Stripe, vrai catalogue + vraies photos (Open Beauty Facts) et prix sourcés.

## Design (5 déc. 2026)
- Polices auto-hébergées (@fontsource-variable) : Fraunces (titres, font-serif) et Inter (texte). Importées dans app/layout.tsx.
- Logo = pastille « S » + nom (components/Logo.tsx). Menu avec icônes lucide (Header.tsx). Pied de page avec plan du site (components/Footer.tsx, masqué sur « / »).
- globals.css : cartes cliquables (a.card, button.card) qui se soulèvent au survol, apparition douce des pages (fade-up), contour clavier visible, animations coupées si « réduire les animations ».

- Carrousel 3D (components/ProductCarousel3D.tsx) en haut de /decouvrir : 6 mieux notés (1 par catégorie), anneau CSS 3D, glisser avec inertie + ressort, flèches, clavier, lecture auto (pause au survol), halo à la couleur de la marque. Inspiration demandée : prompt Movento « 3D can carousel » (page non lue : movento.dev bloqué par le réseau de l'environnement, la propriétaire a refusé l'environnement dédié).
- Tuiles « + » pour ajouter une photo (components/AddPhotoTile.tsx) : /analyser, cartes /associer, point peau /suivi. Un seul bouton (le téléphone propose appareil photo ou galerie), onde au survol, progression pendant la lecture, « Changer » sur l'aperçu. onOpen sert au quota de scans (fenêtre d'abonnement) et à l'appareil photo guidé.

- /produits, filtre Budget : une seule barre (BudgetSlider dans ProductExplorer.tsx) pour produit, /100 ml ou /mois, échelle racine carrée (précision sur les petits prix), histogramme des produits qui s'allume en direct, « N dans ce budget ». Plus de champs min/max ni de raccourcis ≤ 10 €.
- /routine : bandeau « Adopter cette routine » placé sous la liste des produits suggérés.
- /suivi, point peau : « Une remarque » et « Photo » côte à côte, deux cases de même hauteur (h-60), empilées sur téléphone. Le point peau ne s'affiche qu'après « Faire mon point peau » (en haut) : il défile maintenant jusqu'à l'écran. Section Avant / après vide = tuile « + Ma première photo » qui ouvre le point peau avec l'appareil photo guidé. Pointillés des tuiles dessinés en SVG (plus de pixels parasites dans les coins).

## Version vitrine (branche `vitrine`, 5 déc. 2026, en attente de validation)
- La version en ligne (main) est conservée telle quelle ; la refonte vit sur la branche `vitrine` (aperçu Vercel).
- Visuels produits = rendus studio 3D (three.js) dans public/packshots/<marque>-<categorie>.webp (+ -s.webp 320 px). Générés par scripts/packshots (scene.js = flacons, matières, étiquettes ; render.mjs = rendu dans Chromium). Commande : `npx esbuild scripts/packshots/scene.js --bundle --format=iife --outfile=/tmp/scene.js && node scripts/packshots/render.mjs /tmp/scene.js`. ProductVisual les utilise automatiquement (repli SVG si marque inconnue). À remplacer par de vraies photos avec le vrai catalogue.
- Welcome.tsx refait façon site vitrine : grand titre, flacons en scène (parallaxe souris + défilement, étiquettes flottantes), bandeau d'ingrédients défilant, « Comment ça marche » avec visuel collant qui change au défilement (3 étapes), bande catalogue horizontale, chiffres réels animés, appel final sur fond sombre. Utilitaires globals.css : .bleed (pleine largeur), .reveal (apparition au défilement), .marquee, .no-scrollbar.

## Conventions
- Interface et textes en français. Explications à l'utilisatrice simples, non techniques, étape par étape.
- Stack : Next.js 15 (App Router), React 19, TypeScript, Tailwind v4 (`@utility` dans globals.css, modificateur important en suffixe `!`).
- Vérifier avec `npx tsc --noEmit` et `npx next build` avant de pousser.
