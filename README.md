# Peaussibilité — décodez votre skincare

SaaS skincare (Next.js 15, React 19, TypeScript, Tailwind v4) : annuaire de produits, analyse de composition INCI,
dictionnaire d'ingrédients, alternatives moins chères et routine optimisée sous contrainte de budget.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Fonctionnalités

| Page | Rôle |
|---|---|
| `/produits` | Annuaire filtrable : recherche (nom, marque, ingrédient), catégorie, type de peau, préoccupation, **budget** (prix produit / prix au 100 ml / coût mensuel), exclusions (parfum, allergènes, alcool, HE, sulfates, parabens, silicones, comédogènes), grossesse, score minimum, tris. Filtres synchronisés dans l'URL. |
| `/produits/[slug]` | Fiche : score composition, points forts, vigilance, compatibilité par type de peau, tableau INCI détaillé, prix au 100 ml, coût mensuel estimé, **alternatives moins chères** (mêmes actifs). |
| `/ingredients` + `/ingredients/[slug]` | Dictionnaire : note, fonctions, comédogénicité, irritation, grossesse, produits qui le contiennent triés par prix. |
| `/analyser` | Collez n'importe quelle liste INCI → score, alertes, compatibilité et produits similaires. |
| `/routine` | Routine par étapes choisies, optimisée (programmation dynamique) pour maximiser la pertinence **sans dépasser le budget** (total d'achat ou coût mensuel). |
| `/profil` | Type de peau, préoccupations, budget max, grossesse — stocké en localStorage, personnalise scores et tris. |
| `/tarifs` | Page de plans (Découverte / Premium / Pro). |

### API

- `GET /api/products?category=serum&maxPrice=20&skin=grasse&concern=acne&sansParfum=1`
- `POST /api/analyze` — body `{ "inci": "Aqua, Glycerin, ..." }`

## Architecture

```
src/data/ingredients.ts   base d'ingrédients (note, comédogénicité, irritation, flags, bénéfices…)
src/data/products.ts      catalogue réel (généré par scripts/catalogue/build.mjs depuis Open Beauty Facts)
src/lib/analyze.ts        parsing INCI + scoring (pondéré par position dans la liste)
src/lib/match.ts          pertinence profil, similarité (actifs clés), alternatives
src/lib/routine.ts        optimiseur de routine sous budget
src/lib/pricing.ts        prix/100 ml, coût mensuel (doses moyennes par catégorie)
```

### Scoring
- Base 66 ; bonus des ingrédients « excellent »/« bon » à rendements décroissants (max +30), pondéré par la position.
- Malus « attention » −12 / « à éviter » −22, peu atténué en fin de liste (les allergènes agissent à faible dose).
- Compatibilité par type de peau : ingrédients déconseillés, comédogénicité (≥ 3) pour peaux grasses/mixtes, irritation pour peaux sensibles.

## Pour passer en production
- Remplacer `src/data/*` par une vraie base (Postgres + Prisma/Drizzle) et un back-office d'import des INCI.
- Faire valider la base d'ingrédients par un·e professionnel·le (dermatologue / formulateur).
- Comptes utilisateurs (Auth.js / Clerk), paiement Stripe pour Premium, photos produits.
- Photos et listes INCI : Open Beauty Facts (photos CC BY-SA, données ODbL), crédit affiché sur chaque fiche et en pied de page. Prix = prix publics indicatifs.
