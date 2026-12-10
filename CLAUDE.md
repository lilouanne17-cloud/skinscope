# Peaussibility (ex-SkinScope, puis Fiole) — notes de contexte

SaaS skincare en français, inspiré de Beauty Decoded et SkinSort : annuaire de produits,
analyse de composition INCI, dictionnaire d'ingrédients, alternatives moins chères,
routine optimisée sous budget.

## État (3 déc. 2026)
- En ligne : https://www.peaussibility.com (domaine acheté sur Vercel ; skinscope.vercel.app marche aussi). Vercel, compte Hobby (passer en Pro avant de vendre), déploiement auto à chaque push sur `main`. Double authentification activée sur GitHub et Vercel.
- Dépôt : github.com/lilouanne17-cloud/skinscope.
- Version vitrine + vrai catalogue + nom Peaussibility mis en ligne sur `main` le 5 déc. 2026. Méthode : travailler sur une branche (aperçu Vercel), mettre sur main seulement quand la propriétaire dit « mets-la en ligne ».
- Google Search Console pas encore configuré (sitemap.xml et robots.txt déjà en place ; il faudra ajouter la balise de vérification Google dans src/app/layout.tsx → metadata.verification.google).

## Parcours
- `/` = page d'accueil (components/Welcome.tsx : accroche, bouton « Commencer mon diagnostic », exemple de diagnostic réel tiré du catalogue, 3 étapes) puis questionnaire (Quiz.tsx, phase "intro" → "quiz" ; 7 questions, + test de peau si « je ne sais pas ») → écran d'analyse → diagnostic
  (ingrédients à rechercher/éviter, routine floutée sauf 1er produit) → choix de formule (mensuel/annuel),
  formule recommandée selon les réponses. Inspiré du parcours d'entrée de Beauty Decoded, sans copier textes ni design.
- `/decouvrir` = ancienne page d'accueil. `/abonnement` = récap de formule ; paiement NON branché (Stripe à faire).
- `/analyser` : scan photo de la liste INCI (OCR Tesseract.js dans le navigateur, fichiers auto-hébergés dans public/ocr via scripts/copy-ocr.mjs, lancé en prebuild/predev) + correspondance approximative des noms mal lus.
- `/associer` : jeu de cartes « Puis-je les utiliser ensemble ? » (2 produits via recherche, photo ou liste collée → retournement → verdict). Carte remplie = liste des ingrédients lus (pastilles colorées par note) ; la photo scannée ou la liste collée reste glissée sur le côté de la carte (clic = agrandir). Règles d'association par familles d'actifs dans src/lib/compat.ts ; bloc « Avec quoi l'associer ? » (components/Pairings.tsx) sur fiches produits et /analyser.
- `/suivi` : suivi de la peau. Point peau tous les 14 jours (notes 1–5 par critère selon le profil, réaction, contexte, note, photo compressée), courbe d'évolution, avant/après photo (components/PhotoCompare.tsx : curseur à glisser, frise, choix avant/après, écart de jours et de note), prise de photo guidée (components/PhotoCapture.tsx : caméra frontale, ovale de cadrage, photo précédente en transparence, repli galerie ; toutes les photos recadrées en 3:4 600×800 via src/lib/photo.ts), bilan/conseils (src/lib/tracking.ts → advise), routine adoptée depuis /routine (« Adopter cette routine »). Données en localStorage uniquement (pas de compte) : à migrer vers une base avec comptes utilisateurs.
- Onglets (ordre voulu par la propriétaire) : Trouver un produit, Créer ma routine, Les ingrédients, Scanner & analyser, Mon suivi, Abonnements. « Associer mes produits » retiré du menu, du pied de page et du sitemap à sa demande (6 déc.) ; la page /associer existe encore mais n'est plus reliée.
- Style : la propriétaire ne veut PAS d'emojis (effet « fait par l'IA »). Icônes = lucide-react ; visuels produits = illustrations SVG de flacons par catégorie/marque (components/ProductVisual.tsx), à remplacer par de vraies photos quand le catalogue sera réel.
- Scans photo : FREE_SCANS = 2 offerts (src/lib/plans.ts), compteur en localStorage (src/lib/quota.ts), puis fenêtre d'abonnement (components/Paywall.tsx, grille partagée components/PlanPicker.tsx). Coller une liste reste gratuit. Remise à zéro pour tests : /analyser?reinitialiser-scans. activePlan() ne passera à premium qu'avec Stripe + comptes.
- Formules définies dans src/lib/plans.ts (Découverte 0 €, Premium 4,99 €/mois ou 39,99 €/an ; plus de Pro depuis le 10 déc.).

## Audit qualité (4 déc. 2026, skills web-design-guidelines + anti-ai-slop)
- Fait : titre + description uniques par page (template « %s | Peaussibility » dans layout.tsx, layout.tsx par route pour les pages client), favicon app/icon.svg, image de partage app/opengraph-image.tsx, page /confidentialite (vraie : tout reste dans le navigateur, aucun pisteur), zones tactiles ≥ 44 px sur mobile (chips max-sm:min-h-11), filtres repliés sur mobile dans /produits, catégories en défilement horizontal, champs avec aria-label, gris trop clairs (stone-400) remplacés, « Le plus populaire » → « Recommandé » (pas d'utilisatrices réelles : ne pas afficher de fausse preuve sociale).
- Analyse IA des photos de peau : prévue avec Premium (comptes + Stripe), nécessite consentement + mise à jour de /confidentialite (envoi à un serveur), affichage « ce que l'on observe », jamais un diagnostic.
- Reste (nécessite la propriétaire) : mentions légales (identité de l'éditrice, obligatoire en France), CGV avant Stripe, vrai catalogue + vraies photos (Open Beauty Facts) et prix sourcés.

## Design (5 déc. 2026)
- Polices auto-hébergées (@fontsource-variable) : Fraunces (titres, font-serif) et Inter (texte). Importées dans app/layout.tsx.
- Logo = pastille avec une petite fiole (BottleMark) + nom « Peaussibility » (components/Logo.tsx). Menu avec icônes lucide (Header.tsx). Pied de page avec plan du site (components/Footer.tsx, masqué sur « / »).
- globals.css : cartes cliquables (a.card, button.card) qui se soulèvent au survol, apparition douce des pages (fade-up), contour clavier visible, animations coupées si « réduire les animations ».

- Carrousel 3D (components/ProductCarousel3D.tsx) en haut de /decouvrir : 6 mieux notés (1 par catégorie), anneau CSS 3D, glisser avec inertie + ressort, flèches, clavier, lecture auto (pause au survol), halo à la couleur de la marque. Inspiration demandée : prompt Movento « 3D can carousel » (page non lue : movento.dev bloqué par le réseau de l'environnement, la propriétaire a refusé l'environnement dédié).
- Tuiles « + » pour ajouter une photo (components/AddPhotoTile.tsx) : /analyser, cartes /associer, point peau /suivi. Un seul bouton (le téléphone propose appareil photo ou galerie), onde au survol, progression pendant la lecture, « Changer » sur l'aperçu. onOpen sert au quota de scans (fenêtre d'abonnement) et à l'appareil photo guidé.

- /produits, filtre Budget : une seule barre (BudgetSlider dans ProductExplorer.tsx) pour produit, /100 ml ou /mois, échelle racine carrée (précision sur les petits prix), histogramme des produits qui s'allume en direct, « N dans ce budget ». Plus de champs min/max ni de raccourcis ≤ 10 €.
- /routine : bandeau « Adopter cette routine » placé sous la liste des produits suggérés.
- /suivi, point peau : « Une remarque » et « Photo » côte à côte, deux cases de même hauteur (h-60), empilées sur téléphone. Le point peau ne s'affiche qu'après « Faire mon point peau » (en haut) : il défile maintenant jusqu'à l'écran. Section Avant / après vide = tuile « + Ma première photo » qui ouvre le point peau avec l'appareil photo guidé. Pointillés des tuiles dessinés en SVG (plus de pixels parasites dans les coins).

## Version vitrine + vrai catalogue (5 déc. 2026, en ligne)
- La version en ligne (main) est conservée telle quelle ; la refonte vit sur la branche `vitrine` (aperçu Vercel : skinscope-git-vitrine-la-8aa3.vercel.app).
- Vrai catalogue : 45 produits réels (CeraVe, La Roche-Posay, Avène, Bioderma, The Ordinary, Garnier, Aroma-Zone, Clinique, COSRX, Beauty of Joseon…). Liste et prix dans scripts/catalogue/list.mjs ; `node scripts/catalogue/build.mjs` télécharge via curl les photos (public/produits/<slug>.webp + -s.webp) et les listes INCI depuis Open Beauty Facts et régénère src/data/products.ts. match.mjs aide à trouver les fiches (codes-barres).
- Réseau : environnement cloud « skinscope » créé avec accès à world/fr/images/static.openbeautyfacts.org.
- Prix = prix publics indicatifs (mention sur chaque fiche). Crédit « Photo et ingrédients : Open Beauty Facts, CC BY-SA » sur chaque fiche, en pied de page et en bas de l'accueil. Mention « Peaussibility n'est lié à aucune des marques citées ».
- Produits écartés faute de photo ou de liste INCI lisible sur Open Beauty Facts : Klairs, SkinCeuticals C E Ferulic, Laneige, Kiehl's, Paula's Choice BHA, Avène Cleanance et SPF (liste illisible), etc. Garnier Super UV : liste nettoyée à la main (inciFix, texte parasite retiré, aucun ingrédient ajouté).
- ProductVisual : vraie photo si `image`, sinon illustration SVG de repli. Accueil (Welcome.tsx) façon site vitrine : éventail de photos produits (parallaxe), bandeau d'ingrédients, « Comment ça marche » avec visuel collant, bande catalogue, chiffres réels animés, appel final. Carrousel 3D de /decouvrir = cartes photo. Utilitaires globals.css : .bleed, .reveal, .marquee, .no-scrollbar.

## Nouveau nom : Peaussibility (5 déc. 2026, branche `vitrine`)
- Nom final choisi par la propriétaire : « Peaussibility » (domaine acheté sur Vercel : peaussibility.com, renouvellement auto le 5 déc. ; le nom s'écrit donc « Peaussibility », à l'anglaise). « Fiole » abandonné (fiole.com/.app pris). Logo : « Peau » en couleur blush + « ssibility », pastille avec la fiole (BottleMark). Accroche : « La skincare expliquée simplement, du premier sérum à la routine experte. »
- Renommé partout dans l'interface (logo, icône d'onglet, image de partage, titres, pied de page, crédits).
- Volontairement gardés : clés localStorage `skinscope-*` (sinon les données des utilisatrices seraient perdues), adresse du site = https://www.peaussibility.com (peaussibility.com redirige en 308 vers www, réglé dans Vercel) dans robots.ts, sitemap.ts, layout.tsx (metadataBase) et /confidentialite ; nom du dépôt GitHub et du projet Vercel.

## Refonte recherche + routine payante (6 déc. 2026, en ligne)
- Demande : plus épuré, pro, « pas comme une recherche sur Temu », type de peau / préoccupations en cases à sélectionner, pas tout gratuit.
- components/choices.tsx : ChoiceCard (case avec icône, titre, explication, coche), SkinPicker, ConcernPicker, textes SKIN_INFO / CONCERN_INFO. Utilisés sur /produits, /routine, /profil.
- /produits (ProductExplorer.tsx) : recherche en grand, puis « Quel soin cherchez-vous ? » = tuiles photo par catégorie (photo du produit le mieux noté, nombre de produits), puis pastilles Type de peau / Besoin / Budget / Composition qui ouvrent un panneau de cases (bas de l'écran sur téléphone, rendu par createPortal car les ancêtres animés cassent position:fixed), filtres actifs en étiquettes supprimables, grille de cartes photo (ProductCard), puis « Bien choisir » (conseils par catégorie CAT_TIPS) et « Comment lire une fiche ».
- /routine : assistant en 4 étapes (peau, priorités, gestes, budget), qui démarre sur le résultat si le profil existe (ProfileProvider expose `ready`). Résultat : récap modifiable, 1er produit visible, les autres verrouillés (components/Locked.tsx : LockedPick, aucun nom ni prix dans la page), encart « Débloquez votre routine complète » → /abonnement?plan=premium. Version abonnée : tous les produits, totaux, « Adopter cette routine ».
- Diagnostic (Quiz.tsx) : produits 2 à 4 de la routine remplacés par LockedPick (plus de photo devinable).
- (Ancien aperçu ?apercu=premium supprimé sur la branche `comptes` : la formule vient du compte.) Le calcul de routine reste dans le navigateur (catalogue public) ; seul l'affichage est réservé aux abonnées.

## Comptes + paiement (6 déc. 2026, branche `comptes`, aperçu skinscope-git-comptes-la-8aa3.vercel.app)
- Comptes : Supabase (auth e-mail + mot de passe, @supabase/ssr). Clés lues dans src/lib/supabase/env.ts (NEXT_PUBLIC_SUPABASE_URL / _ANON_KEY, SUPABASE_SERVICE_ROLE_KEY), à ajouter via l'intégration Supabase de Vercel. Sans clés, le site marche comme avant (pas de bouton compte, « ouvre bientôt »).
- Table `accounts` (supabase/schema.sql, à coller une fois dans le SQL Editor) : profil peau, client Stripe, formule. Lecture de sa ligne seulement (RLS), écritures par le serveur (clé service).
- Paiement : Stripe, seule variable STRIPE_SECRET_KEY (mode test). Produits et prix créés automatiquement au premier achat d'après lib/plans.ts (lookup_key peaussibility_<plan>_<cycle>, TTC). Espace client Stripe (portail) créé automatiquement. Pas de webhook : l'état est relu chez Stripe (lib/billing/stripe.ts syncPlan) au retour du paiement, sur /compte, et si l'info a plus d'une heure (planOf).
- Pages : /connexion (connexion, inscription, mot de passe oublié), /mot-de-passe, /compte (formule, gérer via Stripe, profil, déconnexion, suppression du compte), /auth/callback. API : /api/compte, /api/compte/abonnement, /api/compte/supprimer, /api/profil, /api/paiement/session, /api/paiement/portail. middleware.ts rafraîchit la session.
- components/AccountProvider.tsx (useAccount : user, plan, refresh, signOut) ; le profil peau se synchronise avec le compte (ProfileProvider). /routine débloquée selon la formule du compte (plus de ?apercu=premium). PayButton sur /abonnement.
- /confidentialite mise à jour (compte, Supabase UE, Stripe, suppression).
- Liens par mail : sur iPad, le lien s'ouvre dans Safari (pas le navigateur de l'inscription) → exchangeCodeForSession échoue (PKCE). /auth/callback renvoie alors vers /connexion?confirme=1 (« adresse confirmée, connectez-vous »). Route /auth/confirm (token_hash + verifyOtp) prête : avant la mise en ligne, passer les modèles d'e-mail Supabase (Confirm signup, Reset password) sur token_hash pour que ça marche dans tous les navigateurs. Sur l'aperçu, Safari bute aussi sur la connexion Vercel (aperçus protégés).
- Fait le 6 déc. : intégration Supabase, schema.sql, URL Configuration, Stripe test + STRIPE_SECRET_KEY (Production + Preview). Inscription testée le 7 déc. (ok via connexion manuelle).
- À faire par la propriétaire : intégration Supabase dans Vercel (région UE), coller schema.sql, Supabase > Authentication > URL Configuration (Site URL https://www.peaussibility.com, Redirect URLs https://www.peaussibility.com/** et https://skinscope-git-*-la-8aa3.vercel.app/**), compte Stripe en test + STRIPE_SECRET_KEY dans Vercel. Avant le mode réel : CGV + mentions légales (SIRET), Vercel Pro, e-mails d'inscription via un vrai service (limite d'envoi de Supabase gratuit).

## Nouvelle offre (10 déc. 2026, branche `offre`, partie de `comptes`, aperçu skinscope-git-offre-la-8aa3.vercel.app)
- Décision de la propriétaire : site centré sur la routine personnalisée (dans le budget, produits compatibles, rien de mauvais pour la peau). Deux formules seulement : Découverte (gratuit) et Premium 4,99 €/mois ou 39,99 €/an. Formule Pro supprimée (et la réponse « Je suis professionnelle » du questionnaire).
- Offres selon la période (fin d'année, début d'année, promo exceptionnelle) : src/lib/promo.ts (PROMOS : nom, prix réduit, début, fin, durée du prix réduit). Bandeau (components/PromoBanner.tsx, caché aux abonnées), prix barrés sur /tarifs, /abonnement, PlanPicker, accueil, /routine. Au paiement, coupon Stripe créé automatiquement (peaussibility_<id>_<cycle>) et appliqué sans code ; hors offre, case code promo. Offre en cours : « Offre de fin d'année », 3,99 €/mois jusqu'au 31 déc. 2026, prix gardé tant que l'abonnement dure.
- Menu réduit : Ma routine, Produits, Ingrédients, Mon suivi, Abonnement. Scanner accessible sous la recherche de /produits et dans le pied de page.
- Accueil : section « Premium » (3 promesses, « Bientôt » : routine cheveux, sommeil/alimentation, page cycle, carte prix avec offre).
- Accroche de l'accueil (demande de la propriétaire) : « Savez-vous vraiment ce qui est bon pour votre peau ? » + routine personnalisée peau, cheveux, budget.
- Routine cheveux (10 déc.) : catalogue de 35 vrais produits (scripts/catalogue/hair-list.mjs → `node scripts/catalogue/build-hair.mjs` → src/data/hair-products.ts + public/produits/cheveux/). Logique dans src/lib/hair.ts : profil (cuir chevelu, forme, épaisseur, besoins, sans parfum), lecture de la composition (sulfates, silicones lourds, protéines, beurres, antipelliculaires), note par produit, choix par geste sous budget avec pénalités quand des produits se contredisent (sans sulfates + silicones lourds, trop de protéines, trop riche pour cheveux fins), repli sur l'essentiel si budget serré, conseils de gestes. Page /routine/cheveux (assistant 4 étapes, profil en localStorage `skinscope-cheveux`, pas encore synchronisé avec le compte), onglets Peau / Cheveux (components/RoutineTabs.tsx). Gratuit : 1er produit visible, le reste verrouillé.
- Prévu ensuite : étape 2 = page Ma routine abonnée + conseils sommeil, alimentation, cycle (question facultative « conseils liés au cycle ? », pas de question homme/femme ; donnée de santé → reste sur l'appareil ou accord explicite) .

## Conventions
- Interface et textes en français. Explications à l'utilisatrice simples, non techniques, étape par étape.
- Stack : Next.js 15 (App Router), React 19, TypeScript, Tailwind v4 (`@utility` dans globals.css, modificateur important en suffixe `!`).
- Vérifier avec `npx tsc --noEmit` et `npx next build` avant de pousser.
