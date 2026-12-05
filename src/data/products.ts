import type { Product } from "@/lib/types";

/**
 * Catalogue : vrais produits vendus en France.
 * Photos et listes d'ingrédients : Open Beauty Facts (https://world.openbeautyfacts.org),
 * photos sous licence CC BY-SA 3.0, données sous licence ODbL. Généré par scripts/catalogue/build.mjs.
 * Prix : prix public indicatif en France, peut varier selon le magasin.
 */
export const PRODUCTS: Product[] = [
  {
    "slug": "bioderma-sensibio-h2o",
    "brand": "Bioderma",
    "name": "Sensibio H2O eau micellaire",
    "category": "demaquillant",
    "price": 15.9,
    "volume": 500,
    "skinTypes": [
      "sensible",
      "seche",
      "normale"
    ],
    "when": "both",
    "description": "L'eau micellaire de référence pour les peaux sensibles : démaquille sans frotter ni rincer.",
    "inci": "Aqua, PEG-6 Caprylic/Capric Glycerides, Fructooligosaccharides, Mannitol, Xylitol, Rhamnose, Cucumis Sativus Fruit Extract, Propylene Glycol, Cetrimonium Bromide, Disodium EDTA",
    "image": "/produits/bioderma-sensibio-h2o.webp",
    "source": "https://world.openbeautyfacts.org/product/3701129812129"
  },
  {
    "slug": "garnier-eau-micellaire",
    "brand": "Garnier",
    "name": "Solution micellaire tout-en-1",
    "category": "demaquillant",
    "price": 5.9,
    "volume": 400,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Eau micellaire petit prix pour le visage et les yeux.",
    "inci": "Eau, HEXYLENE GLYCOL, GLYCERIN, POLOXAMER 184, ROSA DAMASCENA FLOWER WATER, PPG-26-BUTETH-26, PEG-40 DISODIUM EDTA, PROPANEDIOL, CITRIC ACID, SALICYLIC ACID, MYRTRIMONIUM HYDROGENATED CASTOR OIL, ARGININE",
    "image": "/produits/garnier-eau-micellaire.webp",
    "source": "https://world.openbeautyfacts.org/product/3600542326452"
  },
  {
    "slug": "avene-eau-micellaire",
    "brand": "Avène",
    "name": "Eau micellaire démaquillante",
    "category": "demaquillant",
    "price": 15.9,
    "volume": 400,
    "skinTypes": [
      "sensible",
      "seche",
      "normale"
    ],
    "when": "both",
    "description": "Démaquillant doux à l'eau thermale d'Avène, pour peaux sensibles.",
    "inci": "AVENE THERMAL SPRING WATER (AVENE AQUA), GLYCERIN, PENTYLENE GLYCOL, CITRIC ACID, COCO-GLUCOSIDE ETHYL LAUROYL ARGINATE HCL, FRAGRANCE (PARFUM), POLYGLYCERYL-4 CAPRATE, POLYGLYCERYL-6 CAPRYLATE, TREHALOSE, WATER AQUA",
    "image": "/produits/avene-eau-micellaire.webp",
    "source": "https://world.openbeautyfacts.org/product/3282770390179"
  },
  {
    "slug": "clinique-take-the-day-off",
    "brand": "Clinique",
    "name": "Take The Day Off baume démaquillant",
    "category": "demaquillant",
    "price": 37,
    "volume": 125,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "soir",
    "description": "Baume fondant qui dissout le maquillage, même waterproof, puis se rince à l'eau.",
    "inci": "Ethylhexyl Palmitate, Carthamus Tinctorius (Safflower) Seed Oil, Caprylic / Capric Triglyceride, Sorbeth-30 Tetraoleate, Polyethylene, PEG-5 Glyceryl Triisostearate, Water / Aqua / Eau, Tocopherol, Phenoxyethanol",
    "image": "/produits/clinique-take-the-day-off.webp",
    "source": "https://world.openbeautyfacts.org/product/0020714215552"
  },
  {
    "slug": "cerave-gel-moussant",
    "brand": "CeraVe",
    "name": "Gel moussant",
    "category": "nettoyant",
    "price": 12.9,
    "volume": 236,
    "skinTypes": [
      "grasse",
      "mixte"
    ],
    "when": "both",
    "description": "Nettoyant aux céramides et niacinamide pour peaux normales à grasses.",
    "inci": "aqua, water, cocamidopropyl hydroxysultaine, glycerin, sodium lauroyl sarcosinate, propanediol, peg-150 pentaerythrityl tetrastearate, niacinamide, peg-6 caprylic, capric glycerides, ceramide np, ceramide ap, ceramide eop, carbomer, sodium methyl cocoyl taurate, sodium chloride, sodium benzoate, sodium lauroyl lactylate, sodium hydroxide, cholesterol, phenoxyethanol, disodium edta, citric acid, tetrasodium edta, phytosphingosine, xanthan gum, ethylhexylglycerin, tocopherol",
    "image": "/produits/cerave-gel-moussant.webp",
    "source": "https://world.openbeautyfacts.org/product/3337875597197"
  },
  {
    "slug": "cerave-creme-lavante",
    "brand": "CeraVe",
    "name": "Crème lavante hydratante",
    "category": "nettoyant",
    "price": 12.9,
    "volume": 236,
    "skinTypes": [
      "seche",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Nettoyant crème non moussant aux céramides, pour peaux normales à sèches.",
    "inci": "aqua/water, glycerin, cetearyl alcohol, peg-40 stearate, stearyl alcohol, potassium phosphate, ceramide np, ceramide ap, ceramide eop, carbomer, glyceryl stearate, behentrimonium methosulfate, sodium lauroyl lactylate, sodium hyaluronate, disodium edta, dipotassium phosphate, cholesterol, phenoxyethanol, xanthan gum, tocopherol, phytosphingosine, ethylhexylglycerin",
    "image": "/produits/cerave-creme-lavante.webp",
    "source": "https://world.openbeautyfacts.org/product/3606000537675"
  },
  {
    "slug": "lrp-effaclar-gel",
    "brand": "La Roche-Posay",
    "name": "Effaclar gel moussant purifiant",
    "category": "nettoyant",
    "price": 12.9,
    "volume": 200,
    "skinTypes": [
      "grasse",
      "mixte"
    ],
    "when": "both",
    "description": "Gel purifiant pour peaux grasses à imperfections, sans savon.",
    "inci": "Aqua / Water / Eau, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Glycerin, Sodium Chloride, Cocamidopropyl Betaine, Punicagranatum Extract, Citric Acid, Sodium Benzoate, Tetrasodium EDTA, Phenoxyethanol, Ethylhexylglycerin, Parfum / Fragrance (Code F.I.L. N° 00082429)",
    "image": "/produits/lrp-effaclar-gel.webp",
    "source": "https://world.openbeautyfacts.org/product/3337872411083"
  },
  {
    "slug": "lrp-toleriane-creme-lavante",
    "brand": "La Roche-Posay",
    "name": "Toleriane crème lavante hydratante",
    "category": "nettoyant",
    "price": 15.9,
    "volume": 400,
    "skinTypes": [
      "sensible",
      "seche",
      "normale"
    ],
    "when": "both",
    "description": "Nettoyant doux pour peaux sensibles, avec céramides et niacinamide.",
    "inci": "AQUA/WATER/EAU, GLYCERIN, PENTAERYTHRITYL TETRAETHYLHEXANOATE, PROPANEDIOL, AMMONIUM POLYACRYLOYLDIMETHYL TAURATE, POLYSORBATE 60, CERAMIDE NP, NIACINAMIDE, SODIUM CHLORIDE, COCO-BETAINE, DISODIUM EDTA, CAPRYLYL GLYCOL, CITRIC ACID, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, PANTHENOL, PENTYLENE GLYCOL, ETHYLHEXYLGLYCERIN, TOCOPHEROL, CHLORPHENESIN, (CODE F.I.L.: N70042220/1)",
    "image": "/produits/lrp-toleriane-creme-lavante.webp",
    "source": "https://world.openbeautyfacts.org/product/3337875545778"
  },
  {
    "slug": "cosrx-low-ph-cleanser",
    "brand": "COSRX",
    "name": "Low pH Good Morning gel nettoyant",
    "category": "nettoyant",
    "price": 12,
    "volume": 150,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "matin",
    "description": "Nettoyant au pH proche de celui de la peau, avec un peu de BHA et de tea tree.",
    "inci": "Water, Cocamidopropyl Betaine, Sodium Lauroyl nicus Branch/Fruit/Leaf Extract, Butylene Glycol, Saccharomyces Methyl Isethionate, Sodium Chloride, Polysorbate 20, Styrax Japo - Ferment, Cryptomeria Japonica Leaf Extract, Nelumbo Nucifera Leaf Extract, Pinus Palustris Leaf Extract, Ulmus Davidiana Root raria Lobata Root Extract, Melaleuca Alternifolia (Tea Tree) Leaf Oil, Extract, Oenothera Biennis (Evening Primrose) Flower Extract, Pue Acid, Ethyl Hexanediol, 1, 2-Hexanediol, Trisodium Ethylenediamine Allantoin, Caprylyl Glycol, Ethylhexylglycerin, Betaine Salicylate, Citric Disuccinate, Sodium Benzoate, Disodium EDTA",
    "image": "/produits/cosrx-low-ph-cleanser.webp",
    "source": "https://world.openbeautyfacts.org/product/8809416470511"
  },
  {
    "slug": "bioderma-sebium-gel",
    "brand": "Bioderma",
    "name": "Sébium gel moussant",
    "category": "nettoyant",
    "price": 11.5,
    "volume": 200,
    "skinTypes": [
      "grasse",
      "mixte"
    ],
    "when": "both",
    "description": "Gel purifiant pour peaux mixtes à grasses.",
    "inci": "Aqua/water/eau, sodium cocoamphoacetate, sodium laureth sulfate, methylpropanediol, disodium edta, mannitol, xylitol, rhamnose, fructooligosaccharides, zinc sulfate, copper sulfate, ginkgo biloba leaf extract, peg-90 glyceryl isostearate, lactic acid, laureth-2, potassium sorbate, sodium chloride, propylene glycol, sodium hydroxide, fragrance (parfum). [bi 418]",
    "image": "/produits/bioderma-sebium-gel.webp",
    "source": "https://world.openbeautyfacts.org/product/3401578653709"
  },
  {
    "slug": "banila-clean-it-zero-mousse",
    "brand": "Banila Co",
    "name": "Clean It Zero mousse nettoyante",
    "category": "nettoyant",
    "price": 15,
    "volume": 150,
    "skinTypes": [
      "normale",
      "mixte"
    ],
    "when": "both",
    "description": "Mousse coréenne, deuxième étape du double nettoyage.",
    "inci": "Water, Glycerin, Myristic Acid, Potassium Hydroxide, Lauric Acid, Laureth-7, Palmitic Acid, Glycol Distearate, Glycol stearate, PEG-8, Sodium Methyl Stearoyl Taurate, Sorbitan Olivate, Butylene Glycol, Panax Notoginseng Root Extract, Fragrance, Tocopheryl Acetate, Disodium EDTA, Hydroxyethylcellulose, Malpighia Glabra (Acerola) Fruit Extract, Aspalathus Linearis Leaf Extract, CI 14700",
    "image": "/produits/banila-clean-it-zero-mousse.webp",
    "source": "https://world.openbeautyfacts.org/product/8809370696286"
  },
  {
    "slug": "ordinary-glycolic-7",
    "brand": "The Ordinary",
    "name": "Glycolic Acid 7 % lotion tonique",
    "category": "tonique",
    "price": 10.9,
    "volume": 240,
    "skinTypes": [
      "normale",
      "mixte"
    ],
    "when": "soir",
    "description": "Lotion exfoliante à l'acide glycolique pour un teint plus lumineux. Le soir, avec une protection solaire le lendemain.",
    "inci": "Aqua (Water), Glycolic Acid, Rosa Damascena Flower Water, Centaurea Cyanus Flower Water, Aloe Barbadensis Leaf Water, Propanediol, Glycerin, Triethanolamine, Aminomethyl Propanol, Panax Ginseng Root Extract, Tasmannia Lanceolata Fruit/Leaf Extract, Aspartic Acid, Alanine, Glycine, Serine, Valine, Isoleucine, Proline, Threonine, Histidine, Phenylalanine, Glutamic Acid, Arginine, Pca, Sodium Pca, Sodium Lactate, Fructose, Glucose, Sucrose, Urea, Hexyl Nicotinate, Dextrin, Citric Acid, Polysorbate 20, Gellan Gum, Trisodium Ethylenediamine Disuccinate, Sodium Chloride, Hexylene Glycol, Potassium Sorbate, Sodium Benzoate, 1, 2-Hexanediol, Caprylyl Glycol",
    "image": "/produits/ordinary-glycolic-7.webp",
    "source": "https://world.openbeautyfacts.org/product/0769915190977"
  },
  {
    "slug": "pixi-clarity-tonic",
    "brand": "Pixi",
    "name": "Clarity Tonic",
    "category": "tonique",
    "price": 15,
    "volume": 100,
    "skinTypes": [
      "grasse",
      "mixte"
    ],
    "when": "soir",
    "description": "Lotion aux acides (salicylique, glycolique) pour les peaux à imperfections.",
    "inci": "Aqua/Water/Eau, Aloe Barbadensis Leaf Juice, Propanediol, Glycerin, Sodium PCA, Betaine, Lactobacillus Ferment Lysate Filtrate, Glycolic Acid, Sodium Hyaluronate, Salicylic Acid, Glycyrrhiza Glabra (Licorice) Root Extract, Salix Alba (Willow) Bark Extract, Magnesium Ascorbyl Phosphate, Centella Asiatica Extract, Saccharum Officinarum (Sugarcane) Extract/Extrait de Canne à Sucre, Leuconostoc/Radish Root Ferment Filtrate, Propulus Tremuloides Bark Extract, Lactic Acid, Sodium Citrate, Sodium Hydroxide, Ehtylhexylglycerin, Citric Acid, Potassium Sorbate, Sodium Benzoate, Phenoxyethanol",
    "image": "/produits/pixi-clarity-tonic.webp",
    "source": "https://world.openbeautyfacts.org/product/0885190821549"
  },
  {
    "slug": "avene-lotion-tonique",
    "brand": "Avène",
    "name": "Lotion tonique douceur",
    "category": "tonique",
    "price": 14.5,
    "volume": 200,
    "skinTypes": [
      "seche",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Lotion sans alcool pour parfaire le nettoyage des peaux sèches et sensibles.",
    "inci": "AVENE THERMAL SPRING WATER JAVENE AQUA), FRAGRANCE (PARFUM), HYDROGENATED STARCH HYDROLYSATE, PEG7 GLYCERYL COCOATE, PHENOXYETHANOL, STEARALKONIUM HECTORITE, TRISODIUM EDTA, WATER (AQUA)",
    "image": "/produits/avene-lotion-tonique.webp",
    "source": "https://world.openbeautyfacts.org/product/3282779051491"
  },
  {
    "slug": "paulas-choice-mandelique",
    "brand": "Paula's Choice",
    "name": "Skin Perfecting 6 % mandélique + 2 % lactique",
    "category": "exfoliant",
    "price": 39,
    "volume": 88,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "soir",
    "description": "Exfoliant doux aux acides mandélique et lactique, adapté aux peaux sensibles.",
    "inci": "Water, 2, 3-Butanediol, Mandelic Acid, Lactic Acid, Sodium Hydroxide, Myrica Cerifera (Bayberry) Fruit Extract, Akebia Quinata (Chocolate Vine) Stem Extract, Prunus Lannesiana (Cherry Blossom) Flower Extract, Lactobacillus Ferment Lysate, Saccharomyces Lysate, Achillea Millefolium Extract, Saccharide Isomerate, Arginine, Hydroxyacetophenone, Butylene Glycol, Sodium Phytate, Pentylene Glycol, Xanthan Gum, Citric Acid, Sodium Citrate, 1, 2-Hexanediol, Caprylyl Glycol, Sodium Benzoate",
    "image": "/produits/paulas-choice-mandelique.webp",
    "source": "https://world.openbeautyfacts.org/product/2000000152356"
  },
  {
    "slug": "ordinary-lactic-10",
    "brand": "The Ordinary",
    "name": "Lactic Acid 10 % + HA",
    "category": "exfoliant",
    "price": 9.5,
    "volume": 30,
    "skinTypes": [
      "normale",
      "mixte"
    ],
    "when": "soir",
    "description": "Exfoliant à l'acide lactique, plus doux que le glycolique.",
    "inci": "AQUA (WATER), LACTIC ACID, GLYCERIN, PENTYLENE GLYCOL, PROPANEDIOL, SODIUM HYDROXIDE, SODIUM HYALURONATE CROSSPOLYMER, TASMANNIA LANCEOLATA FRUIT/LEAF EXTRACT, ACACIA SENEGAL GUM, XANTHAN GUM, ISOCETETH-20, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, ETHYLHEXYLGLYCERIN, 1, 2-HEXANEDIOL, CAPRYLYL GLYCOL",
    "image": "/produits/ordinary-lactic-10.webp",
    "source": "https://world.openbeautyfacts.org/product/0769915190373"
  },
  {
    "slug": "aroma-zone-niacinamide",
    "brand": "Aroma-Zone",
    "name": "Sérum niacinamide 10 %, cuivre et zinc",
    "category": "serum",
    "price": 7.5,
    "volume": 30,
    "skinTypes": [
      "grasse",
      "mixte"
    ],
    "when": "both",
    "description": "Sérum français à la niacinamide pour réguler le sébum et resserrer l'aspect des pores.",
    "inci": "Aqua, Niacinamide, Salix Nigra Bark Extract, Zinc PCA, sodium Hyaluronate, Copper PCA, Biosaccharide Gum-1, Glycerin, Levulinic Acid, Sodium Levulinate, Glyceryl Caprylate, Sodium Anisate, Sodium Hydroxide, Tetrasodium Glutamate Diacetate",
    "image": "/produits/aroma-zone-niacinamide.webp",
    "source": "https://world.openbeautyfacts.org/product/00432401"
  },
  {
    "slug": "ordinary-hyaluronic-b5",
    "brand": "The Ordinary",
    "name": "Hyaluronic Acid 2 % + B5",
    "category": "serum",
    "price": 9.5,
    "volume": 30,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Sérum hydratant à l'acide hyaluronique et vitamine B5.",
    "inci": "Aqua/Water/Eau, Sodium Hyaluronate, Propandiol, Pentylene Glycol, Hydrolyzed Hyaluronic Acid, Sodium Hyaluronate Crosspolymer, Phospholipids, Sphingolipids, Panthenol, Anthemis Nobilis Flower Extract, Glycerin, Polysorbate 20, Citric Acid, Sodium Citrate, Panisic Acid, Tocopherol, Trisodium Ethylenediamine Disuccinate, Caprylyl Glycol, Ethoxydiglycol, Ethylhexylglycerin, Hexylene Glycol, Phenoxyethanol, Chlorphenesin",
    "image": "/produits/ordinary-hyaluronic-b5.webp",
    "source": "https://world.openbeautyfacts.org/product/0769915194982"
  },
  {
    "slug": "ordinary-retinol-1",
    "brand": "The Ordinary",
    "name": "Retinol 1 % in Squalane",
    "category": "serum",
    "price": 9.9,
    "volume": 30,
    "skinTypes": [
      "normale",
      "mixte"
    ],
    "when": "soir",
    "description": "Rétinol dans du squalane, pour les rides et le grain de peau. À introduire progressivement.",
    "inci": "Squalane, Caprylic/Capric Triglyceride, Simmondsia Chinensis (Jojoba) Seed Oil, Retinol, Solanum Lycopersicum (Tomato) Fruit Extract, Rosmarinus Officinalis (Rosemary) Leaf Extract, Hydroxymethoxyphenyl Decanone, BHT",
    "image": "/produits/ordinary-retinol-1.webp",
    "source": "https://world.openbeautyfacts.org/product/0769915193985"
  },
  {
    "slug": "ordinary-azelaic-10",
    "brand": "The Ordinary",
    "name": "Azelaic Acid Suspension 10 %",
    "category": "serum",
    "price": 11.5,
    "volume": 30,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Crème-sérum à l'acide azélaïque pour les rougeurs, imperfections et marques.",
    "inci": "AQUA (WATER), ISODECYL NEOPENTANOATE, DIMETHICONE. AZELAIC ACID, DIMETHICONE/BIS-ISOBUTYL PPG-20 CROSSPOLYMER, DIMETHYL ISOSORBIDE, HYDROXYETHYL ACRYLATE/SODIUM ACRYLOYLDIMETHYL TAURATE COPOLYMER, POLYSILICONE-11, ISOHEXADECANE, TOCOPHEROL, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, ISOCETETH-20, POLYSORBATE 60. TRIETHANOLAMINE. ETHOXYDIGLYCOL. PHENOXYETHANOL, CHLORPHENESIN",
    "image": "/produits/ordinary-azelaic-10.webp",
    "source": "https://world.openbeautyfacts.org/product/0769915190588"
  },
  {
    "slug": "lrp-hyalu-b5-serum",
    "brand": "La Roche-Posay",
    "name": "Hyalu B5 sérum",
    "category": "serum",
    "price": 39.9,
    "volume": 30,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Sérum repulpant à l'acide hyaluronique et vitamine B5.",
    "inci": "AQUA / WATER • GLYCERIN • ALCOHOL DENAT. • PROPYLENE GLYCOL • PANTHENOL PENTYLENE GLYCOL • DIMETHICONE PEG-6 CAPRYLIC/CAPRIC GLYCERIDES • PPG-6-DECYLTETRADECETH-30 • GLYCERYL ISOSTEARATE • MADECASSOSIDE • SODIUM HYALURONATE • AMMONIUM POLYACRYLOYLDIMETHYL TAURATE • DISODIUM EDTA • HYDROLYZED HYALURONIC ACID CAPRYLYL GLYCOL CITRICACID • XANTHAN GUM • BUTYLENE GLYCOL TOCOPHEROL• PHENOXYETHANOL • PARFUM / FRAGRANCE. (CODE F.I.L. : B212343/1)",
    "image": "/produits/lrp-hyalu-b5-serum.webp",
    "source": "https://world.openbeautyfacts.org/product/3337875583657"
  },
  {
    "slug": "vichy-mineral-89",
    "brand": "Vichy",
    "name": "Minéral 89 booster",
    "category": "serum",
    "price": 29.9,
    "volume": 50,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Booster hydratant à l'eau volcanique et à l'acide hyaluronique.",
    "inci": "AQUA/WATER, PEG/PPG/POLYBUTYLENE GLYCOL-8/5/3 GLYCERIN, GLYCERIN, BUTYLENE GLYCOL, METHYL GLUCETH-20, CARBOMER, SODIUM HYALURONATE, PHENOXYETHANOL, CAPRYLYL GLYCOL, CITRIC ACID, BIOSACCHARIDE GUM-1, Code F.I.L.:B199024/1",
    "image": "/produits/vichy-mineral-89.webp",
    "source": "https://world.openbeautyfacts.org/product/3337875543248"
  },
  {
    "slug": "garnier-vitamine-c-serum",
    "brand": "Garnier",
    "name": "Sérum booster éclat vitamine C",
    "category": "serum",
    "price": 12.9,
    "volume": 30,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "matin",
    "description": "Sérum à la vitamine C (dérivé) et niacinamide, petit prix.",
    "inci": "AQUA / WATER, GLYCERIN, ALCOHOL DENAT., DIPROPYLENE GLYCOL, BUTYLENE GLYCOL, NIACINAMIDE, PEG/PPG/POLYBUTYLENE GLYCOL-8/5/3 GLYCERIN, HYDROXYETHYLPIPERAZINE ETHANE SULFONIC ACID, ISONONYL ISONONANOATE, ASCORBYL GLUCOSIDE, CITRUS LIMON FRUIT EXTRACT / LEMON FRUIT EXTRACT, POTASSIUM HYDROXIDE, 2-MERCAPTONICOTINOYL GLYCINE, SODIUM HYALURONATE, SODIUM THIOSULFATE, SILICA, ADENOSINE, PHENYLETHYL RESORCINOL, AMMONIUM POLYACRYLOYLDIMETHYL TAURATE, HYDROGENATED LECITHIN, CAPRYLYL GLYCOL, TETRASODIUM GLUTAMATE DIACETATE, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, XANTHAN GUM, TOCOPHERYL ACETATE, SALICYLIC ACID, CHLORPHENESIN, CI 15510 / ORANGE 4, CI 19140 / YELLOW 5, LINALOOL, GERANIOL, LIMONENE, PARFUM / FRAGRANCE",
    "image": "/produits/garnier-vitamine-c-serum.webp",
    "source": "https://world.openbeautyfacts.org/product/3600542536837"
  },
  {
    "slug": "caudalie-vinoperfect-serum",
    "brand": "Caudalie",
    "name": "Vinoperfect sérum éclat anti-taches",
    "category": "serum",
    "price": 49.5,
    "volume": 30,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Sérum à la viniférine pour les taches et le teint terne.",
    "inci": "Aqua/water/eau, butylene glycol, glycerin, cococaprylate/ caprate, squalane, palmitoyl grapevine shoot extract, polyglyceryl-3 distearate, bisabolol, glyceryl stearate, xanthan gum, caprylyl glycol, microcrystalline cellulose, polyacrylate crosspolymer-6, potassium sorbate, glyceryl stearate citrate, citric acid, sodium phytate, sodium hydroxide, parfum (fragrance).(243/032)",
    "image": "/produits/caudalie-vinoperfect-serum.webp",
    "source": "https://world.openbeautyfacts.org/product/3522933034329"
  },
  {
    "slug": "ordinary-caffeine-egcg",
    "brand": "The Ordinary",
    "name": "Caffeine Solution 5 % + EGCG",
    "category": "contour-yeux",
    "price": 9.5,
    "volume": 30,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Sérum à la caféine pour les poches et les cernes.",
    "inci": "AQUA (WATER), CAFFEINE, MALTODEXTRIN, GLYCERIN, PROPANEDIOL, EPIGALLOCATECHIN GALLATYL GLUCOSIDE, GALLYL GLUCOSIDE, HYALURONIC ACID, OXIDIZED GLUTATHIONE, MELANIN, GLYCINE SOJA (SOYBEAN) SEED EXTRACT, PENTYLENE GLYCOL, HYDROXYETHYLCELLULOSE, POLYACRYLATE CROSSPOLYMER-6, XANTHAN GUM, LACTIC ACID, DEHYDROACETIC ACID, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, PROPYL GALLATE, DIMETHYL ISOSORBIDE, BENZYLALCOHOL, 1, 2-HEXANEDIOL, ETHYLHEXYLGLYCERIN, PHENOXYETHANOL, CAPRYLYL GLYCOL",
    "image": "/produits/ordinary-caffeine-egcg.webp",
    "source": "https://world.openbeautyfacts.org/product/0769915190670"
  },
  {
    "slug": "boj-revive-eye-serum",
    "brand": "Beauty of Joseon",
    "name": "Revive Eye Serum ginseng + rétinal",
    "category": "contour-yeux",
    "price": 17,
    "volume": 30,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "soir",
    "description": "Sérum yeux coréen au ginseng et au rétinal.",
    "inci": "Aqua, Glycerin, Dipropylene Glycol, Caprylic/Capric Triglyceride, 1, 2-Hexanediol, Butylene Glycol Dicaprylate/Dicaprate, Niacinamide, Pentaerythrityl Tetraethylhexanoate, Cetearyl Alcohol, Cetearyl Olivate, Sorbitan Olivate, Butylene Glycol, Hydrogenated Lecithin, Panax Ginseng Root Extract, Carbomer, Glyceryl Stearate, Tromethamine, Macadamia Ternifolia Seed Oil, Ethylhexylglycerin, Adenosine, Cholesterol, Dextrin, Polyglyceryl-10 Oleate, Theobroma Cacao (Cocoa) Extract, Disodium EDTA, Brassica Campestris (Rapeseed) Sterols, Phytosteryl/Behenyl/Octyldodecyl Lauroyl Glutamate, Retinal, Silica, Aluminum/Magnesium Hydroxide Stearate, Sodium Hyaluronate, Tocopherol, Potassium Cetyl Phosphate, Pentaerythrityl Tetra-di-t-butyl Hydroxyhydrocinnamate, Ceramide NP, Palmitoyl Tripeptide-5",
    "image": "/produits/boj-revive-eye-serum.webp",
    "source": "https://world.openbeautyfacts.org/product/8809738316146"
  },
  {
    "slug": "loreal-revitalift-filler-yeux",
    "brand": "L'Oréal Paris",
    "name": "Revitalift Filler crème yeux",
    "category": "contour-yeux",
    "price": 24.9,
    "volume": 15,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Crème contour des yeux à l'acide hyaluronique.",
    "inci": "899330 30 - AQUA / WATER, GLYCERIN, DIMETHICONE, SACCHAROMYCES/ XYLINUM/BLACK TEA FERMENT, PROPANEDIOL, DIISOPROPYL SEBACATE, PENTYLENE GLYCOL, BETAINE, DI-C12-13 ALKYL MALATE, BUTYROSPERMUM PARKII BUTTER / SHEA BUTTER, POLYGLYCERYL-6 DISTEARATE, HYDROXYPROPYL TETRAHYDROPYRANTRIOL, CETYL ALCOHOL, MYRISTYL MYRISTATE, PENTAERYTHRITYL TETRAETHYLHEXANOATE, CAFFEINE, DIPEPTIDE DIAMINOBUTYROYL BENZYLAMIDE DIACETATE, DISODIUM EDTA, SECALE CEREALE SEED EXTRACT / RYE SEED EXTRACT, SODIUM HYALURONATE, ASCORBYLGLUCOSIDE, TOCOPHERYL ACETATE, STEARALKONIUM HECTORITE, AMMONIUM ACRYLOYLDIMETHYLTAURATE/STEARETH-25 METHACRYLATE CROSSPOLYMER, BEHENYL ALCOHOL, BIOTIN, CAPRYLYLGLYCOL, CITRIC ACID, DISODIUM STEAROYL GLUTAMATE, HYDROXYETHYLCELLULOSE, JOJOBA ESTERS, POLYGLYCERYL-3 BEESWAX, PROPYLENE GLYCOL, SODIUM CITRATE, XANTHAN GUM, DIMETHICONE/VINYL DIMETHICONE CROSSPOLYMER, DIMETHICONOL, CHLORPHENESIN, PHENOXYETHANOL, POTASSIUM SORBATE. FIL B233493/1",
    "image": "/produits/loreal-revitalift-filler-yeux.webp",
    "source": "https://world.openbeautyfacts.org/product/3600524017729"
  },
  {
    "slug": "caudalie-baume-regard",
    "brand": "Caudalie",
    "name": "Resveratrol-Lift baume liftant regard",
    "category": "contour-yeux",
    "price": 45,
    "volume": 15,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Baume regard au resvératrol et à l'acide hyaluronique.",
    "inci": "AQUA/WATER/EAU, GLYCERIN*, BUTYLENE GLYCOL*, COCO-CAPRYLATE*, ISOAMYL LAURATE*, ALBIZIA JULIBRISSIN BARK EXTRACT*, POLYACRYLATE CROSSPOLYMER-6, SODIUM POLYACRYLATE, ETHYLHEXYLGLYCERIN, GLYCOL PALMITATE, PALMITOYL GRAPEVINE SHOOT EXTRACT*, TOCOPHEROL*, CAPRYLYL GLYCOL, SORBITAN LAURATE*, XANTHAN GUM, PICEA ABIES WOOD EXTRACT*, BENZYL ALCOHOL, HYDROLYZED HYALURONIC ACID, CARBOMER, HYDROXYETHYLCELLULOSE*, ACETYL DIPEPTIDE-1 CETYL ESTER, SODIUM PHYTATE*, ACRYLATES/C10-30 ALKYL ACRYLATE CROSSPOLYMER, HYALURONIC ACID, SODIUM BENZOATE, DARUTOSIDE*(159/028)",
    "image": "/produits/caudalie-baume-regard.webp",
    "source": "https://world.openbeautyfacts.org/product/3522930031871"
  },
  {
    "slug": "cerave-creme-hydratante",
    "brand": "CeraVe",
    "name": "Crème hydratante",
    "category": "hydratant",
    "price": 15.9,
    "volume": 340,
    "skinTypes": [
      "seche",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Crème riche aux céramides pour les peaux sèches, visage et corps.",
    "inci": "AQUA/WATER, GLYCERIN, CETEARYL ALCOHOL, CAPRYLIC/CAPRIC TRIGLYCERIDE, CETYL ALCOHOL, CETEARETH-20, PETROLATUM, DIMETHICONE, PHENOXYETHANOL, BEHENTRIMONIUM METHOSULFATE, POTASSIUM PHOSPHATE, ETHYLHEXYLGLYCERIN, SODIUM LAUROYL LACTYLATE, DISODIUM EDTA, DIPOTASSIUM PHOSPHATE, CERAMIDE NP, CERAMIDE AP, PHYTOSPHINGOSINE, CHOLESTEROL, XANTHAN GUM, CARBOMER, SODIUM HYALURONATE, TOCOPHEROL, CERAMIDE",
    "image": "/produits/cerave-creme-hydratante.webp",
    "source": "https://world.openbeautyfacts.org/product/3337875597470"
  },
  {
    "slug": "lrp-toleriane-sensitive",
    "brand": "La Roche-Posay",
    "name": "Toleriane Sensitive crème",
    "category": "hydratant",
    "price": 18.9,
    "volume": 40,
    "skinTypes": [
      "sensible",
      "seche",
      "normale"
    ],
    "when": "both",
    "description": "Crème apaisante pour peaux sensibles, formule courte.",
    "inci": "AQUA, GLYCERIN, SQUALANE DIMETHICONE, ZEA MAYS STARCH NIACINAMIDE, AMMONIUM POLYACRYLOYLDIMETHYL TAURATE, MYRISTYL MYRISTATE, SODIUM HYDROXIDE, STEARIC ACID PALMITIC ACID XANTHAN GUM, CAPRYLOYL GLYCINE, CAPRYLYL GLYCOL, CERAMIDE NP, MYRISTIC ACID, POTASSIUM CETYL PHOSPHATE, GLYCERYL STEARATE SE. (CODE F.I.L. : C229150/1) Distribution reservee aux depositaires agrees La Roche-Posay. La Roche-Posay Laboratoire Dermatologique CAI 86270 La Roche-Posay, France TSA 75000 93584 ST OUEN CEDEX FR",
    "image": "/produits/lrp-toleriane-sensitive.webp",
    "source": "https://world.openbeautyfacts.org/product/3337875578486"
  },
  {
    "slug": "lrp-cicaplast-b5",
    "brand": "La Roche-Posay",
    "name": "Cicaplast Baume B5",
    "category": "hydratant",
    "price": 19.9,
    "volume": 100,
    "skinTypes": [
      "seche",
      "normale",
      "sensible"
    ],
    "when": "soir",
    "description": "Baume réparateur pour les zones irritées et la barrière cutanée abîmée.",
    "inci": "Aqua/water, hydrogenated polyisobutene, dimethicone, glycerin, Butyrospermum parkii butter/shea butter, panthenol, propanediol, butylene glycol, aluminum starch octenylsuccinate, cetyl PEG/PPG-10/1 dimethicone, trihydroxystearin, zinc gluconate, madecassoside, manganese gluconate, silica aluminum hydroxide, magnesium sulfate, disodium EDTA, copper gluconate, capryloyl glycine, citric acid, acetylated glycol stearate, polyglyceryl-4 isostearate, tocopherol, pentaerythrityl tetra-di-t-butyl hydroxyhydrocinnamate, CI 77891 (titanium dioxide),",
    "image": "/produits/lrp-cicaplast-b5.webp",
    "source": "https://world.openbeautyfacts.org/product/3337872413018"
  },
  {
    "slug": "avene-cicalfate-creme",
    "brand": "Avène",
    "name": "Cicalfate+ crème réparatrice",
    "category": "hydratant",
    "price": 11.5,
    "volume": 40,
    "skinTypes": [
      "seche",
      "normale",
      "sensible"
    ],
    "when": "soir",
    "description": "Crème réparatrice et protectrice pour peaux irritées.",
    "inci": "Avene thermal spring water, caprylic triglyceride, mineral oil (paraffinum liquidum), glycerin, hydrogenated vegetable oil, zinc oxide, propylene glycol, polyglyceryl-2 sesquisostearate, peg-22/dodecyl glycol copolymer, aluminum stearate, aquaphilus dolomiae ferment filtrate, arginine, beeswax (cera alba), copper sulfate, magnesium stearate, magnesium sulfate, microcrystalinne wax (cera microcristallina), tromethamine, zinc sulfate",
    "image": "/produits/avene-cicalfate-creme.webp",
    "source": "https://world.openbeautyfacts.org/product/3282770204667"
  },
  {
    "slug": "neutrogena-hydro-boost",
    "brand": "Neutrogena",
    "name": "Hydro Boost aqua-gel",
    "category": "hydratant",
    "price": 15.9,
    "volume": 50,
    "skinTypes": [
      "grasse",
      "mixte"
    ],
    "when": "both",
    "description": "Gel-crème léger à l'acide hyaluronique pour peaux normales à mixtes.",
    "inci": "Aqua, Dimethicone, Glycerin, Dimethicone/Vinyl Dimethicone Crosspolymer, Sodium Hyaluronate, Ethylhexylglycerin, Dimethiconol, Cetearyl Olivate, Sorbitan Olivate, Laureth-7, C12-14 Pareth-12 Polyacrylamide, Dimethicone Crosspolymer, Carbomer, C13-14 Isoparaffin, Sodium Hydroxide, Phenoxyethanol, Chlorphenesin, Methylparaben, Benzoic Acid, Parfum, CI 42090",
    "image": "/produits/neutrogena-hydro-boost.webp",
    "source": "https://world.openbeautyfacts.org/product/3574661287201"
  },
  {
    "slug": "clinique-moisture-surge",
    "brand": "Clinique",
    "name": "Moisture Surge 100H",
    "category": "hydratant",
    "price": 52,
    "volume": 75,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Gel-crème hydratant à l'aloe et à l'acide hyaluronique.",
    "inci": "Water\\Aqua\\Eau, Dimethicone, Butylene Glycol, Glycerin, Trisiloxane, Trehalose, Sucrose, Ammonium Acryloyldimethyltaurate/Vp Copolymer, Hydroxyethyl Urea, Camellia Sinensis (Green Tea) Leaf Extract, Silybum Marianum (Lady's Thistle) Extract, Betula Alba (Birch) Bark Extract, Saccharomyces Lysate Extract, Aloe Barbadensis Leaf Water, Aloe Barbadensis Leaf Extract, Thermus Thermophillus Ferment, Caffeine, Sorbitol, Palmitoyl Hexapeptide-12, Sodium Hyaluronate, Caprylyl Glycol, Oleth-10, Sodium Polyaspartate, Aloe Barbadensis Leaf Polysaccharides, Lactobacillus Ferment Lysate, Saccharide Isomerate, Hydrogenated Lecithin, Tocopheryl Acetate, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Glyceryl Polymethacrylate, Tromethamine, Peg-8, Hexylene Glycol, Magnesium Ascorbyl Phosphate, Citric Acid, Bht, Disodium Edta, Sodium Citrate, Potassium Sorbate, Sodium Benzoate, Phenoxyethanol, Red 4 (CI 14700), Yellow 5 (CI 19140)",
    "image": "/produits/clinique-moisture-surge.webp",
    "source": "https://world.openbeautyfacts.org/product/0192333066942"
  },
  {
    "slug": "ordinary-nmf-ha",
    "brand": "The Ordinary",
    "name": "Natural Moisturizing Factors + HA",
    "category": "hydratant",
    "price": 7.9,
    "volume": 30,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Crème hydratante simple et peu chère qui imite les facteurs d'hydratation naturels de la peau.",
    "inci": "Aqua (Water), Caprylic/Capric Triglyceride, Cetyl Alcohol, Propanediol, Stearyl Alcohol, Glycerin, Sodium Hyaluronate, Arginine, Aspartic Acid, Glycine, Alanine, Serine, Valine, Isoleucine, Proline, Threonine, Histidine, Phenylalanine, Glucose, Maltose, Fructose, Trehalose, Sodium Pca, Pca, Sodium Lactate, Urea, Allantoin, Linoleic Acid, Oleic Acid, Phytosteryl Canola Glycerides, Palmitic Acid, Stearic Acid, Lecithin, Triolein, Tocopherol, Carbomer, Isoceteth-20, Polysorbate 60, Sodium Chloride, Citric Acid, Trisodium Ethylenediamine Disuccinate, Pentylene Glycol, Triethanolamine, Sodium Hydroxide, Phenoxyethanol, Chlorphenesin",
    "image": "/produits/ordinary-nmf-ha.webp",
    "source": "https://world.openbeautyfacts.org/product/0769915190731"
  },
  {
    "slug": "weleda-skin-food-light",
    "brand": "Weleda",
    "name": "Skin Food texture légère",
    "category": "hydratant",
    "price": 9.9,
    "volume": 30,
    "skinTypes": [
      "seche",
      "normale",
      "sensible"
    ],
    "when": "both",
    "description": "Version plus légère de la crème culte Skin Food. Contient des huiles essentielles.",
    "inci": "water (aqua ), helianthus annuus (sunflower ) seed oil, glycerin, alcohol, glyceryl stearate citrate, beeswax (cera alba ), theobroma cacao (cocoa ), seed butter, cetearyl alcohol, butyrospermum parkil (shea) butter, limonene, viola tricolor extract, chamomilla recutita (matricaria ) flower extract, calendula officinalis flower extract, lanolin, carrageenan, xanthan gum, lactic acid, glyceryl caprylate, fragrance (parfum ), linalool, geraniol, citral",
    "image": "/produits/weleda-skin-food-light.webp",
    "source": "https://world.openbeautyfacts.org/product/3596200077555"
  },
  {
    "slug": "nivea-creme",
    "brand": "Nivea",
    "name": "Nivea Crème",
    "category": "hydratant",
    "price": 4.5,
    "volume": 150,
    "skinTypes": [
      "seche",
      "normale",
      "sensible"
    ],
    "when": "soir",
    "description": "La crème de la boîte bleue, riche et parfumée.",
    "inci": "Aqua, Paraffinum Liquidum, Cera Microcristallina, Glycerin, Lanolin Alcohol (Eucerit), paraffin, Panthenol, Decyl Oleate, Octyldodecanol, Aluminum Stearates, Citric Acid, magnesium Sulfate, Magnesium Stearate, Parfum, Limonene, Geraniol, Hydroxycitronellal, Linalool, citronellol, benzyl Benzoate, Cinnamyl Alcohol",
    "image": "/produits/nivea-creme.webp",
    "source": "https://world.openbeautyfacts.org/product/4005800001192"
  },
  {
    "slug": "lrp-anthelios-uvmune",
    "brand": "La Roche-Posay",
    "name": "Anthelios UVMune 400 fluide anti-taches SPF50+",
    "category": "spf",
    "price": 25.9,
    "volume": 50,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "matin",
    "description": "Fluide très haute protection, y compris contre les UVA longs, avec un actif anti-taches.",
    "inci": "Aqua, Alcohol Denat., Silica, Diisopropyl Adipate, Diisopropyl Sebacate, Ethylhexyl Triazone, Butyl Methoxydibenzoylmethane, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Dicaprylyl Carbonate, Glycerin, Propanediol, C12-22 Alkyl Acrylate/Hydroxyethylacrylate Copolymer, Diethylamino Hydroxybenzoyl Hexyl Benzoate, C12-15 Alkyl Benzoate, Methoxypropylamino Cyclohexenylidene Ethoxyethylcyanoacetate, Perlite, Drometrizole Trisiloxane, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Citric Acid, Disodium Phosphate, Hydroxyacetophenone, Hydroxyethylcellulose, 2-Mercaptonicotinoyl Glycine, Pentaerythrityl Tetra-Di-T-Butyl Hydroxyhydrocinnamate, Pentylene Glycol, Polysorbate 60, Sodium Phosphate, Sodium Thiosulfate, Terephthalylidene Dicamphor Sulfonic Acid, Tocopherol, Triethanolamine, Trisodium Ethylenediamine Disuccinate",
    "image": "/produits/lrp-anthelios-uvmune.webp",
    "source": "https://world.openbeautyfacts.org/product/3337875917407"
  },
  {
    "slug": "bioderma-photoderm-aquafluide",
    "brand": "Bioderma",
    "name": "Photoderm Max Aquafluide SPF50+",
    "category": "spf",
    "price": 17.9,
    "volume": 40,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "matin",
    "description": "Fluide très léger au fini sec.",
    "inci": "AQUA/WATER/EAU, DICAPRYLYL CARBONATE, OCTOCRYLENE, METHYLENE BIS-BENZOTRIAZOLYL TETRAMETHYLBUTYLPHENOL [NANO], BUTYL METHOXYDIBENZOYLMETHANE, GLYCERIN, METHYL METHACRYLATE CROSSPOLYMER, CYCLOHEXASILOXANE, CYCLOPENTASILOXANE, BIS-ETHYLHEXYLOXYPHENOL METHOXYPHENYL TRIAZINE, POLYMETHYLSILSESQUIOXANE, METHYLPROPANEDIOL, HDI/TRIMETHYLOL HEXYLLACTONE CROSSPOLYMER, C20-22 ALKYL PHOSPHATE, C20-22 ALCOHOLS, DECYL GLUCOSIDE, GLYCERYL STEARATE CITRATE, PENTYLENE GLYCOL, MICROCRYSTALLINE CELLULOSE, C30-45 ALKYL CETEARYL DIMETHICONE CROSSPOLYMER, 1, 2-HEXANEDIOL, CAPRYLYL GLYCOL, DISODIUM EDTA, XANTHAN GUM, MANNITOL, XYLITOL, SODIUM HYDROXIDE, CELLULOSE GUM, RHAMNOSE, PROPYLENE GLYCOL, CITRIC ACID, ECTOIN, TOCOPHEROL",
    "image": "/produits/bioderma-photoderm-aquafluide.webp",
    "source": "https://world.openbeautyfacts.org/product/3401561197715"
  },
  {
    "slug": "isdin-fotoultra-active-unify",
    "brand": "ISDIN",
    "name": "FotoUltra 100 Active Unify fusion fluid",
    "category": "spf",
    "price": 34,
    "volume": 50,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "matin",
    "description": "Protection solaire anti-taches, texture fluide.",
    "inci": "de proteccion solar. No aplicar sobre heridas abiertas. Ningun producto de proteccion solar bloquea al 100% la radiacion UV. Resistente al agua. Testado dermatologicamente. Ingredients/Ingredientes: Aqua (Water), Dibutyl Adipate, Cyclopentasi- loxane, Octocrylene, Niacinamide, Alcohol Denat., Titanium Dioxide [Nano], Butyl Methoxydibenzoylmethane, Cyclohexasiloxane, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Butylene Glycol, PEG-30 Dipolyhydroxystearate, Glycerin, Nylon-12, PEG-10 Dimethicone, Sodium Chloride, Phenoxyethanol, Silica, Dimethicone, Phenylethyl Resorcinol, Disteardimonium Hectorite, Panthenol, Tocopheryl Acetate, Allantoin, Glyceryl Stearate, Parfum (Fragrance), Disodium EDTA, Ethylhexylglycerin, Sodium Hyaluronate, Dimethiconol, PEG-8, Tocophe- rol, Tetrapeptide-30, Ascorbyl Palmitate, Ascorbic Acid, Citric Acid",
    "image": "/produits/isdin-fotoultra-active-unify.webp",
    "source": "https://world.openbeautyfacts.org/product/8470001710529"
  },
  {
    "slug": "boj-relief-sun",
    "brand": "Beauty of Joseon",
    "name": "Relief Sun riz + probiotiques SPF50+",
    "category": "spf",
    "price": 18,
    "volume": 50,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "matin",
    "description": "Crème solaire coréenne au fini lumineux, appréciée sous le maquillage.",
    "inci": "Water, Dibutyl Adipate, Propanediol, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Polymethylsilsesquioxane, Ethylhexyl Triazone, Niacinamide, 1, 2-Hexanediol, Butyloctyl Salicylate, Glycerin, Butylene Glycol, Oryza Sativa (Rice) Extract, Betaine, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Panthenol, Cetearyl Alcohol, Behenyl Alcohol, Cetearyl Olivate, Sorbitan Olivate, Cetearyl Glucoside, Polyglyceryl-3 Methylglucose Distearate, Caprylyl Methicone, Glyceryl Stearate, Polyacrylate Crosspolymer-6, Polyacrylate-13, Polyisobutene, Polysorbate 20, Sorbitan Isostearate, Hydroxyacetophenone, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Tromethamine, Adenosine, Disodium EDTA, Caprylyl Glycol, Ethylhexylglycerin, Oryza Sativa (Rice) Bran Oil, Oryza Sativa (Rice) Germ Oil, Oryza Sativa (Rice) Bran Water, Oryza Sativa (Rice) Extract (10, 120 ppm), Aspergillus Ferment, Saccharomyces Ferment Filtrate, Lactobacillus/Rice Ferment (10, 120 ppm), Aspergillus Ferment Extract, Bacillus/Soybean Ferment Extract, Bacillus/Soybean Ferment Filtrate, Saccharomyces Ferment Filtrate",
    "image": "/produits/boj-relief-sun.webp",
    "source": "https://world.openbeautyfacts.org/product/8809782555508"
  },
  {
    "slug": "garnier-super-uv",
    "brand": "Garnier",
    "name": "Ambre Solaire Super UV acide hyaluronique SPF50+",
    "category": "spf",
    "price": 11.9,
    "volume": 40,
    "skinTypes": [
      "seche",
      "grasse",
      "mixte",
      "normale",
      "sensible"
    ],
    "when": "matin",
    "description": "Protection solaire visage petit prix.",
    "inci": "Aqua/Water, Alcohol Denat., Diisopropyl Sebacate, Silica, Isopropyl Myristate, Ethylhexyl Salicylate, Ethylhexyl Triazone, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Butyl Methoxydibenzoylmethane, Glycerin, C12-22 Alkyl Acrylate/Hydroxyethylacrylate Copolymer, Propanediol, Drometrizole Trisiloxane, Perlite, Caprylic/Capric Triglyceride, Tocopherol, Hydroxyacetophenone, Hydroxyethylcellulose, Sodium Hyaluronate, Thermus Thermophillus Ferment, Phenoxyethanol, Triethanolamine, Trisodium Ethylenediamine Disuccinate, Caprylyl Glycol, Terephthalylidene Dicamphor Sulfonic Acid, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Potassium Sorbate",
    "image": "/produits/garnier-super-uv.webp",
    "source": "https://world.openbeautyfacts.org/product/3600542578585"
  },
  {
    "slug": "cattier-masque-argile-verte",
    "brand": "Cattier",
    "name": "Masque argile verte",
    "category": "masque",
    "price": 6.5,
    "volume": 100,
    "skinTypes": [
      "grasse",
      "mixte"
    ],
    "when": "soir",
    "description": "Masque bio à l'argile verte pour purifier les peaux grasses.",
    "inci": "Aqua, Kaolin, Illite, Glycerin, Montmorillonite, Helianthus Annuus Hybrid Oil, Cetearyl Alcohol, Cetearyl Glucoside, Xanthan Gum, Benzyl Alcohol, Lactic Acid, Mentha Piperita Oil*, Rosmarinus Officinalis Leaf Oil*, Tocopherol, Aloe Barbadensis Leaf Juice Powder, Menthol, Pinene, Camphor. 2411002",
    "image": "/produits/cattier-masque-argile-verte.webp",
    "source": "https://world.openbeautyfacts.org/product/3283950924030"
  },
  {
    "slug": "cattier-masque-argile-rose",
    "brand": "Cattier",
    "name": "Masque argile rose",
    "category": "masque",
    "price": 6.5,
    "volume": 100,
    "skinTypes": [
      "sensible",
      "seche",
      "normale"
    ],
    "when": "soir",
    "description": "Masque bio à l'argile rose, plus doux, pour peaux sensibles.",
    "inci": "Kaolin, Aqua, Mentha Piperita Extract*, Butyrospermum Parkii Butter*, Cetearyl Alcohol, Cetearyl Glucoside, Aloe Barbadensis Leaf Extract*, Benzyl Alcohol, Parfum, Lactic Acid",
    "image": "/produits/cattier-masque-argile-rose.webp",
    "source": "https://world.openbeautyfacts.org/product/3283950910910"
  },
  {
    "slug": "loreal-pure-clay",
    "brand": "L'Oréal Paris",
    "name": "Argile Pure masque",
    "category": "masque",
    "price": 13.9,
    "volume": 50,
    "skinTypes": [
      "grasse",
      "mixte"
    ],
    "when": "soir",
    "description": "Masque aux trois argiles pour les pores.",
    "inci": "917087 13 Aqua/Water, Kaolin, Glycerin, Coco-Betaine, Propanediol, Sodium Lauroyl Sarcosinate, Potassium Laurate, Acrylates Copolymer, Hydroxypropyl Starch Phosphate, Sodium Chloride, Phenoxyethanol, Parfum/Fra - Grance, Tetrasodium Edta, Ci 77499/Iron Oxides, Moroccan Lava Clay, Montmorillonite, Ethylhexylglycerin, Charcoal Powder, Limonene, Linalool, Sodium Benzoate, Polyglyc - Erin-10, Polyglyceryl-10 Myristate, Polyglycer - Yl-10 Stearate, Citric Acid, Sodium Dehydroacetate, Tocopherol. F.I.L. # D203898/1",
    "image": "/produits/loreal-pure-clay.webp",
    "source": "https://world.openbeautyfacts.org/product/0007124935553"
  }
];

export const PRODUCT_BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));
