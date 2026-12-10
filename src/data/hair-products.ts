import type { HairProduct } from "@/lib/hair";

/**
 * Catalogue cheveux : vrais produits vendus en France.
 * Photos et listes d'ingrédients : Open Beauty Facts (https://world.openbeautyfacts.org),
 * photos sous licence CC BY-SA 3.0, données sous licence ODbL. Généré par scripts/catalogue/build-hair.mjs.
 * Prix : prix public indicatif en France, peut varier selon le magasin.
 */
export const HAIR_PRODUCTS: HairProduct[] = [
  {
    "slug": "klorane-ortie",
    "brand": "Klorane",
    "name": "Shampooing séboréducteur à l'ortie",
    "category": "shampoing",
    "price": 9.9,
    "volume": 200,
    "scalp": [
      "gras"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles",
      "crepus"
    ],
    "concerns": [
      "volume"
    ],
    "description": "Pour les cheveux qui regraissent vite : espace les shampoings.",
    "inci": "WATER (AQUA), SODIUM LAURETH SULFATE, PROPYLENE GLYCOL, COCO-GLUCOSIDE, LAURYL BETAINE POLYSORBATE 20, ASCORBYL PALMITATE, CARAMEL CETEARETH-60 MYRISTYL GLYCOL, CITRIC ACID, FRAGRANCE (PARFUM), .GLYCERYL OLEATE, GREEN 3 (CI 42053), HYDROGENATED PALM GLYCERIDES CITRATE, HYDROXYPROPYL GUAR HYDROXYPROPYLTRIMONIUM CHLORIDE, LECITHIN, PHENOXYETHANOL, SODIUM BENZOATE, SODIUM CHLORIDE, TOCOPHEROL, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, URTICA DIOICA (NETTLE) ROOT EXTRACT (URTICA DIOICA ROOT EXTRACT)",
    "image": "/produits/cheveux/klorane-ortie.webp",
    "source": "https://world.openbeautyfacts.org/product/3282779007603"
  },
  {
    "slug": "lpm-purifiant-argile",
    "brand": "Le Petit Marseillais",
    "name": "Shampooing purifiant argile blanche et aloe vera",
    "category": "shampoing",
    "price": 3.9,
    "volume": 250,
    "scalp": [
      "gras",
      "normal"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [
      "volume"
    ],
    "description": "Shampooing petit prix à l'argile pour les racines grasses.",
    "inci": "Aqua, Sodium Laureth Sulfate, Glycerin, Cocamidopropyl Betaine, Kaolin, Aloe Barbadensis Leaf Juice, Zinc PCA, Hydroxypropy! Guar Hydroxypropyltrimonium Chloride, Polyquaternium-39, Cocamide MEA, Sodium Lauryl Sulfate, Styrene/Acrylates Copolymer, Sodium Chloride, Acrylates Copolymer, Citric Acid, Sodium Hydroxide, Sodium Benzoate, Potassium Sorbate, Sodium Sulfite, Parfum, Hexyl Cinnamal, Limonene, Linalool, Citronellol, Alpho-isomethyl lonone",
    "image": "/produits/cheveux/lpm-purifiant-argile.webp",
    "source": "https://world.openbeautyfacts.org/product/3574661334912"
  },
  {
    "slug": "garnier-ultra-doux-avoine",
    "brand": "Garnier",
    "name": "Ultra Doux shampooing délicatesse d'avoine",
    "category": "shampoing",
    "price": 3.9,
    "volume": 300,
    "scalp": [
      "normal",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [],
    "description": "Shampooing doux pour un usage fréquent.",
    "inci": "AQUA/WATER, SODIUM LAURETH SULFATE, COCO-BETAINE, GLYCOL DISTEARATE, GLYCERIN, GLYCINE SOJA OIL/SOYBEAN OIL, ALOE BARBADENSIS LEAF JUICE, AVENA SATIVA KERNEL EXTRACT/OAT KERNEL EXTRACT, ORYZA SATIVA STARCH/RICE STARCH, PPG-5-CETETH-20, PEG-55 PROPYLENE GLYCOL OLEATE, PEG-60 HYDROGENATED CASTOR OIL, DICAPRYLYL ETHER, DILAURYL THIODIPROPIONATE, CARBOMER, SODIUM CHLORIDE, SODIUM HYDROXIDE, PROPYLENE GLYCOL, HYDROXYPROPYL GUAR HYDROXYPROPYLTRIMONIUM CHLORIDE, CITRIC ACID, XANTHAN GUM, POLYQUATERNIUM-7, TOCOPHEROL, POTASSIUM SORBATE, SODIUM BENZOATE, SALICYLIC ACID, PARFUM/FRAGRANCE. (F.I.L C253486/1)",
    "image": "/produits/cheveux/garnier-ultra-doux-avoine.webp",
    "source": "https://world.openbeautyfacts.org/product/3600542525770"
  },
  {
    "slug": "garnier-ultra-doux-avocat",
    "brand": "Garnier",
    "name": "Ultra Doux shampooing avocat et karité",
    "category": "shampoing",
    "price": 6.9,
    "volume": 600,
    "scalp": [
      "normal",
      "sec"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles",
      "crepus"
    ],
    "concerns": [
      "secs"
    ],
    "description": "Shampooing nourrissant pour cheveux secs, en grand format.",
    "inci": "AQUA/WATER, SODIUM LAURETH SULFATE, COCO-BETAINE, GLYCERIN, GLYCOL DISTEARATE, SODIUM CHLORIDE, HELIANTHUS ANNUUS SEED OIL/ SUNFLOWER SEED OIL, ROSMARINUS OFFICINALIS LEAF EXTRACT/ROSEMARY LEAF EXTRACT, POUR PLUS D'INFORMATIONS PERSEA GRATISSIMA OIL / AVOCADO OIL, BUTYROSPERMUM PARKII BUTTER/SHEA BUTTER, CARBOMER, PPG-5-CETETH-20, SODIUM HYDROXIDE, CITRIC ACID, POLYQUATERNIUM-10, TOCOPHEROL, SODIUM BENZOATE, CI 15985/YELLOW 6, CI 19140/ YELLOW 5, LINALOOL, COUMARIN, BENZYL ALCOHOL, PARFUM/ FRAGRANCE (F.I.LZ70050466/1)",
    "image": "/produits/cheveux/garnier-ultra-doux-avocat.webp",
    "source": "https://world.openbeautyfacts.org/product/3600542571951"
  },
  {
    "slug": "elseve-huile-extra-shampoing",
    "brand": "L'Oréal Paris",
    "name": "Elseve Huile Extraordinaire shampooing crème",
    "category": "shampoing",
    "price": 4.9,
    "volume": 250,
    "scalp": [
      "normal",
      "sec"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles"
    ],
    "concerns": [
      "secs",
      "frisottis"
    ],
    "description": "Shampooing crème pour cheveux secs et ternes.",
    "inci": "AQUA / WATER, SODIUM LAURETH SULFATE, COCO-BETAINE, GLYCERIN, GLYCOL DISTEARATE, SODIUM CHLORIDE, AMODIMETHICONE, CI 19140 / YELLOW 5, CI 17200 / RED 33, CHAMOMILLA RECUTITA EXTRACT / MATRICARIA FLOWER EXTRACT, COCOS NUCIFERA OIL / COCONUT OIL, SODIUM BENZOATE, SODIUM HYDROXIDE, PPG-5-CETETH-20, TRIDECETH-6, POLYQUATERNIUM-6, SALICYLIC ACID, HELIANTHUS ANNUUS SEED OIL / SUNFLOWER SEED OIL, XYLOSE, NELUMBIUM SPECIOSUM EXTRACT / NELUMBIUM SPECIOSUM FLOWER EXTRACT, DIMETHICONE, LINUM USITATISSIMUM FLOWER EXTRACT, CAPRYLIC/CAPRIC TRIGLYCERIDE, CARBOMER, GARDENIA TAHITENSIS FLOWER EXTRACT, ROSA CANINA FLOWER EXTRACT, BISABOLOL, CETRIMONIUM CHLORIDE, CITRIC ACID, GLYCINE SOJA OIL / SOYBEAN OIL, PARFUM / FRAGRANCE",
    "image": "/produits/cheveux/elseve-huile-extra-shampoing.webp",
    "source": "https://world.openbeautyfacts.org/product/3600522448471"
  },
  {
    "slug": "gliss-ultimate-repair-shampoing",
    "brand": "Schwarzkopf",
    "name": "Gliss Ultimate Repair shampooing",
    "category": "shampoing",
    "price": 4.9,
    "volume": 250,
    "scalp": [
      "normal",
      "sec"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [
      "abimes"
    ],
    "description": "Shampooing à la kératine pour cheveux abîmés et cassants.",
    "inci": "Aqua, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Sodium Chloride, PEG-7 Glyceryl Cocoate, Guar Hydroxypropyltrimonium Chloride, Cocodimonium Hydroxypropyl Hydrolyzed Keratin, Hydrolyzed Keratin, Panthenol, Simmondsia Chinensis Seed Oil, Disodium Cocoamphodiacetate, Sodium Benzoate, Citric Acid, Dimethicone, PEG-40 hydrogenated Castor Oil, Parfum, Cocamide MEA, Hydrogenated Castor Oil, PEG-120 Methyl Glucose Dioleate, Mica, Hexyl Cinnamal, Laureth-4, Laureth-23, Linalool, Limonene, Propylene Glycol, Salicylic Acid, Methyl Paraben, Phenoxyethanol, Potassium Sorbate, CI 77891",
    "image": "/produits/cheveux/gliss-ultimate-repair-shampoing.webp",
    "source": "https://world.openbeautyfacts.org/product/3178040683167"
  },
  {
    "slug": "elseve-color-vive-shampoing",
    "brand": "L'Oréal Paris",
    "name": "Elseve Color-Vive shampooing",
    "category": "shampoing",
    "price": 4.9,
    "volume": 250,
    "scalp": [
      "normal",
      "sec"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [
      "colores"
    ],
    "description": "Shampooing pour cheveux colorés ou méchés.",
    "inci": "AQUA/WATER SODIUM LAURETH SULFATE DIMETHICONE COCO-BETAINE SODIUM CHLORIDE GLYCOL DISTEARATE GUAR HYDROXYPROPYLTRIMONIUM CHLORIDE COCAMIDE MIPA COCOS NUCIFERA OIL/COCONUT OIL SODIUM BENZOATE SODIUM HYDROXIDE PAEONIA OFFICINALIS FLOWER EXTRACT ETHYLHEXYL SALICYLATE SALICYLIC ACID FUMARIC ACID BENZYL ALCOHOL BENZYL SALICYLATE LINALOOL ALPHA-ISOMETHYL IONONE CARBOMER GERANIOL CITRIC ACID. CITRONELLOL POTASSIUM SORBATE HEXYLENE GLYCOL HEXYL CINNAMAL GLYCERIN PARFUM/ FRAGRANCE. (F.I.L C259250/1). ● ● ● ● ● V 350mle L'ORÉAL PARIS 14, rue Royale - 75008 Paris FRANCE TSA 75000 93584 ST QUEN CEDEX FR",
    "image": "/produits/cheveux/elseve-color-vive-shampoing.webp",
    "source": "https://world.openbeautyfacts.org/product/3600524098476"
  },
  {
    "slug": "head-shoulders-classic",
    "brand": "Head & Shoulders",
    "name": "Shampooing antipelliculaire Classic",
    "category": "shampoing",
    "price": 5.5,
    "volume": 250,
    "scalp": [
      "gras",
      "normal"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [
      "pellicules"
    ],
    "description": "Antipelliculaire à la piroctone olamine, pour un usage régulier.",
    "inci": "aqua, sodium laureth sulfate, sodium lauryl sulfate, sodium chloride, cocamidopropyl betaine, sodium xylenesulfonate, glycol distearate, sodium citrate, parfum, piroctone olamine, sodium benzoate, dimethiconol, citric acid, sodium salicylate, guar hydroxypropyltrimonium chloride, dimethicone, hexyl cinnamal, linalool, tetrasodium edta, sodium hydroxide, tea-dodecylbenzenesulfonate, trideceth-10, niacinamide, panthenol, tocopheryl acetate, benzyl alcohol, triethylene glycol, propylene glycol, ci 42090, ci 17200",
    "image": "/produits/cheveux/head-shoulders-classic.webp",
    "source": "https://world.openbeautyfacts.org/product/14100765"
  },
  {
    "slug": "ducray-squanorm",
    "brand": "Ducray",
    "name": "Kelual Squanorm shampooing pellicules sèches",
    "category": "shampoing",
    "price": 19.9,
    "volume": 400,
    "scalp": [
      "sec",
      "sensible",
      "normal"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles",
      "crepus"
    ],
    "concerns": [
      "pellicules"
    ],
    "description": "Traitement des pellicules sèches qui grattent, sans sulfates.",
    "inci": "WATER (AQUA), GLYCERIN, DECYL GLUCOSIDE, DISODIUM COCOYL GLUTAMATE, SUCCINIC ACID, 1, 2-HEXANEDIOL, CAPRYLYL GLYCOL, FRAGRANCE (PARFUM), HYDROXYPROPYL GUAR HYDROXYPROPYLTRIMONIUM CHLORIDE, PIROCTONE OLAMINE, SODIUM HYDROXIDE, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, XANTHAN GUM",
    "image": "/produits/cheveux/ducray-squanorm.webp",
    "source": "https://world.openbeautyfacts.org/product/3282770396515"
  },
  {
    "slug": "bioderma-node-ds",
    "brand": "Bioderma",
    "name": "Nodé DS+ shampooing antirécidive",
    "category": "shampoing",
    "price": 14.9,
    "volume": 125,
    "scalp": [
      "gras",
      "normal",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles"
    ],
    "concerns": [
      "pellicules"
    ],
    "description": "Pour les pellicules tenaces et les plaques qui reviennent.",
    "inci": "aqua/water/eau, sodium laureth sulfate, sodium cocoamphoacetate, peg-60 almond glycerides, sodium lauroyl sarcosinate, citric acid, coco-betaine, sodium citrate, polyacrylate crosspolymer-6, piroctone olamine, peg-90 glyceryl isostearate, polyquaternium-10, pyridoxine hcl, salicylic acid, undecyl alcohol, zinc gluconate, palmitamide mea, sodium hydroxide, mannitol, xylitol, laureth-2, rhamnose, fructooligosaccharides, caprylic/capric triglyceride, laminaria ochroleuca extract, fragrance (parfum). [bi 547]",
    "image": "/produits/cheveux/bioderma-node-ds.webp",
    "source": "https://world.openbeautyfacts.org/product/3701129805060"
  },
  {
    "slug": "bioderma-node-p",
    "brand": "Bioderma",
    "name": "Nodé P shampooing antipelliculaire",
    "category": "shampoing",
    "price": 17.9,
    "volume": 400,
    "scalp": [
      "normal",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles",
      "crepus"
    ],
    "concerns": [
      "pellicules"
    ],
    "description": "Antipelliculaire doux pour un usage fréquent.",
    "inci": "AQUA/WATER/EAU, MAGNESIUM LAURETH SULFATE, PANTHENOL, SODIUM LAUROYL SARCOSINATE, SODIUM COCOAMPHOACETATE, POLYSORBATE 20, PEG-90 GLYCERYL ISOSTEARATE, COCO-GLUCOSIDE, GLYCERYL OLEATE, POLYACRYLATE CROSSPOLYMER-6, CLIMBAZOLE, PIROCTONE OLAMINE, SALICYLIC ACID, SODIUM CITRATE, POLYQUATERNIUM-7, CITRIC ACID, BENZOIC ACID, MANNITOL, XYLITOL, LAURETH-2, LINALOOL, RHAMNOSE, BENZYL SALICYLATE, SODIUM BENZOATE, FRUCTOOLIGOSACCHARIDES, TOCOPHEROL, HYDROGENATED PALM GLYCERIDES CITRATE, FRAGRANCE (PARFUM). [BI 677]",
    "image": "/produits/cheveux/bioderma-node-p.webp",
    "source": "https://world.openbeautyfacts.org/product/3701129804773"
  },
  {
    "slug": "ducray-anaphase",
    "brand": "Ducray",
    "name": "Anaphase+ shampooing complément antichute",
    "category": "shampoing",
    "price": 24.9,
    "volume": 400,
    "scalp": [
      "normal",
      "gras",
      "sec"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles",
      "crepus"
    ],
    "concerns": [
      "chute",
      "volume"
    ],
    "description": "Shampooing tonifiant pour accompagner une chute de cheveux passagère.",
    "inci": "WATER (AQUA), SODIUM LAURETH SULFATE, BETAINE, GLYCERIN, SODIUM COCOAMPHOACETATE, ACRYLATES COPOLYMER, CETEARETH-60 MYRISTYL GLYCOL, PEG-40 HYDROGENATED CASTOR OIL, ALCOHOL, BIOTIN, CITRIC ACID, FRAGRANCE (PARFUM), GLYCERYL LAURATE, GLYCOL DISTEARATE, HYDROLYZED WHEAT PROTEIN, PANTHENOL PANTOLACTONE, PHENOXYETHANOL, POLYQUATERNIUM-7, PYRIDOXINE HCL, RUSCUS ACULEATUS ROOT EXTRACT, SALICYLIC ACID, SODIUM BENZOATE, SODIUM CHLORIDE, SODIUM HYDROXIDE, TOCOPHERYL NICOTINATE, 75526",
    "image": "/produits/cheveux/ducray-anaphase.webp",
    "source": "https://world.openbeautyfacts.org/product/3282770075526"
  },
  {
    "slug": "ducray-elution",
    "brand": "Ducray",
    "name": "Elution shampooing dermo-protecteur",
    "category": "shampoing",
    "price": 15.9,
    "volume": 400,
    "scalp": [
      "sensible",
      "normal"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [],
    "description": "Shampooing doux pour cuir chevelu fragilisé ou lavages fréquents.",
    "inci": "WATER (AQUA), SODIUM LAURETH SULFATE, PEG-7 GLYCERYL COCOÁTE, POLYSORBATE 20, COCO-GLUCOSIDE, GLYCINE, GLYCOL PALMITATE, LAURYL BETAINE, PROPYLENE GLYCOL, ZINC GLUCONATE, CETEARETH-60 MYRISTYL GLYCOL, DISODIUM EDTA, FRAGRANCE (PARFUM), GUAR HYDROXYPROPYLTRIMONIUM CHLORIDE, METHYLISOTHIAZOLINONE, PANTHENOL, PIROCTONE OLAMINE, SODIUM HYDROXIDE",
    "image": "/produits/cheveux/ducray-elution.webp",
    "source": "https://world.openbeautyfacts.org/product/3282779076029"
  },
  {
    "slug": "vichy-dercos-ultra-apaisant",
    "brand": "Vichy",
    "name": "Dercos shampooing ultra apaisant",
    "category": "shampoing",
    "price": 18.9,
    "volume": 390,
    "scalp": [
      "sensible",
      "sec"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles",
      "crepus"
    ],
    "concerns": [],
    "description": "Pour cuir chevelu qui tiraille ou démange, sans sulfates.",
    "inci": "AQUA/WATER, SODIUM COCOYL ISETHIONATE, DISODIUM LAURETH SULFOSUCCINATE, SODIUM LAURYL SULFOACETATE, SODIUM LAUROYL SARCOSINATE, GLYCERIN, GLYCOL DISTEARATE, COCAMIDOPROPYL BETAINE, AMODIMETHICONE, BENZOIC, ACID C12-13 PARETH-23, C12-13 PARETH-3, CARBOMER, CETRIMONIUM CHLORIDE, CITRIC ACID, COCO-BETAINE, DECYL GLUCOSIDE, DIVINYLDIMETHICONE/DIMETHICONE COPOLYMER, HYDROGENATED COCONUT ACID, ISOPROPYL ALCOHOL, PANTHENOL, PANTHENOL PEG-55 PROPYLENE GLYCOL OLEATE, PHENOXYETHANOL, PIROCTONE OLAMINE, POLYQUATERNIUM-10, POLYQUATERNIUM-7, POLYSORBATE 21, PPG-5-CETETH-20, PROPYLENE GLYCOL, PRUNUS ARMENIACAKERNEL OIL/APRICOT KERNEL OIL, SALICYLIC ACID, SODUIM ACETATE, SODIUM BENZOATE, SODIUM CHLORIDE, SODIUM HYDROXIDE, SODIUM ISETHIONATE, TRIDECETH-6, PARFUM/FRAGRANCE",
    "image": "/produits/cheveux/vichy-dercos-ultra-apaisant.webp",
    "source": "https://world.openbeautyfacts.org/product/3337875492805"
  },
  {
    "slug": "klorane-pivoine",
    "brand": "Klorane",
    "name": "Shampooing apaisant à la pivoine",
    "category": "shampoing",
    "price": 9.9,
    "volume": 200,
    "scalp": [
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [],
    "description": "Shampooing apaisant pour cuir chevelu irrité.",
    "inci": "WATER (AQUA), SODIUM LAURETH SULFATE, ZINC COCETH SULFATE, CETEARETH-60 MYRISTYL GLYCOL, COCO-GLUCOSIDE, CARAMEL, CITRIC ACID, FRAGRANCE (PARFUM), HYDROXYPROPYL GUAR HYDROXYPROPYLTRIMONIUM CHLORIDE, PAEONIA LACTIFLORA ROOT EXTRACT, PROPYLENE GLYCOL, RED 33 (CI 17200), SODIUM BENZOATE, SODIUM CHLORIDE, SODIUM HYDROXIDE, TRISODIUM ETHYLENEDIAMINE DISUCCINATE",
    "image": "/produits/cheveux/klorane-pivoine.webp",
    "source": "https://world.openbeautyfacts.org/product/3282770107739"
  },
  {
    "slug": "weleda-avoine",
    "brand": "Weleda",
    "name": "Shampooing régénérant à l'avoine",
    "category": "shampoing",
    "price": 9.9,
    "volume": 190,
    "scalp": [
      "sec",
      "normal"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles",
      "crepus"
    ],
    "concerns": [
      "secs",
      "abimes"
    ],
    "description": "Shampooing sans sulfates, certifié bio, pour cheveux secs.",
    "inci": "Water (Aqua), Disodium Cocoyl Glutamate, Disodium Coco-Glucoside Citrate, Sodium Lauroyl Oat Amino Acids, Alcohol, Glycerin, Xanthan Gum, Sucrose Laurate, Fragrance (Parfum), Glyceryl Caprylate, Sodium PCA, Avena Sativa (Oat) Extract, Simmondsia Chinensis (Jojoba) Seed Oil, Salvia Officinalis (Sage) Leaf Extract, Lactic Acid, Sodium Cocoyl Glutamate, PCA Glyceryl Oleate, Arginine, Hydrolyzed Wheat Protein, Sodium Phytate, Limonene, Linalool, Citronellol, Geraniol, Coumarin",
    "image": "/produits/cheveux/weleda-avoine.webp",
    "source": "https://world.openbeautyfacts.org/product/3596205152158"
  },
  {
    "slug": "weleda-ble",
    "brand": "Weleda",
    "name": "Shampooing équilibrant au blé",
    "category": "shampoing",
    "price": 9.9,
    "volume": 190,
    "scalp": [
      "normal",
      "gras"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles",
      "crepus"
    ],
    "concerns": [],
    "description": "Shampooing sans sulfates, certifié bio, pour cuir chevelu déséquilibré.",
    "inci": "Water (Aqua), Disodium Cocoyl Glutamate, Disodium Coco-Glucoside Citrate, Sodium Lauroyl Oat Amino Acids, Alcohol, Glycerin, Fragrance (Parfum), Xanthan Gum, Triticum Vulgare (Wheat) Germ Oil, Glyceryl Caprylate, Sodium Lauroyl Lactylate, Sodium PCA, Salvia Officinalis (Sage) Leaf Extract, Ruscus Aculeatus Root Extract, Viola Tricolor Extract, Lactic Acid, Sodium Cocoyl Glutamate, Sucrose Laurate, PCA Glyceryl Oleate, Arginine, Sodium Phytate, Limonene, Linalool, Geraniol, Coumarin",
    "image": "/produits/cheveux/weleda-ble.webp",
    "source": "https://world.openbeautyfacts.org/product/3596205152127"
  },
  {
    "slug": "phyto-boucles-intenses",
    "brand": "Phyto",
    "name": "Boucles intenses shampooing",
    "category": "shampoing",
    "price": 15.9,
    "volume": 250,
    "scalp": [
      "normal",
      "sec"
    ],
    "hair": [
      "boucles",
      "crepus",
      "ondules"
    ],
    "concerns": [
      "frisottis",
      "secs"
    ],
    "description": "Shampooing sans sulfates qui respecte les boucles.",
    "inci": "AQUA / WATER / EAU, SODIUM LAUROYL SARCOSINATE, COCAMIDOPROPYL BETAINE, LAURYL GLUCOSIDE, GLYCERIN, ACRYLATES COPOLYMER, CITRIC ACID, COCO-GLUCOSIDE, GLYCERYL OLEATE, GUAR HYDROXYPROPYLTRIMONIUM CHLORIDE, POLYQUATERNIUM-22, XYLITYLGLUCOSIDE, PARFUM / FRAGRANCE, CHLORPHENESIN, GLYCOL DISTEARATE, SODIUM BENZOATE, ANHYDROXYLITOL, MALTITOL, SODIUM HYDROXIDE, PRUNUS AMYGDALUS DULCIS (SWEET ALMOND) OIL, XYLITOL, DISODIUM LAURYL SULFOSUCCINATE, GLYCERYL LAURATE, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, ALTHAEA OFFICINALIS ROOT EXTRACT, BENZYL ALCOHOL, BENZOIC ACID, DEHYDROACETIC ACID, TOCOPHEROL, SODIUM CITRATE, PELVETIA CANALICULATA EXTRACT, HYDROGENATED VEGETABLE GLYCERIDES CITRATE, 4200A",
    "image": "/produits/cheveux/phyto-boucles-intenses.webp",
    "source": "https://world.openbeautyfacts.org/product/3701436930547"
  },
  {
    "slug": "garnier-ultra-doux-ap-avoine",
    "brand": "Garnier",
    "name": "Ultra Doux après-shampooing délicatesse d'avoine",
    "category": "apres-shampoing",
    "price": 3.5,
    "volume": 200,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [],
    "description": "Démêlant léger, sans silicones.",
    "inci": "AQUA / WATER, CETYL ALCOHOL, PEG-180, ELAEIS GUINEENSIS OIL / PALM OIL, HYDROXYETHYLCELLULOSE, DODECENE, SODIUM HYDROXIDE, SODIUM BENZOATE, STEARYL ALCOHOL, AVENA SATIVA KERNEL EXTRACT / OAT KERNEL EXTRACT, POLOXAMER 407, LIMONENE, BENZOIC ACID, BENZYL SALICYLATE, BENZYL ALCOHOL, LINALOOL, XANTHAN GUM, ISOPROPYL MYRISTATE, ISOSTEARYL ALCOHOL, MYRISTYL ALCOHOL, CETRIMONIUM CHLORIDE, CETYL ESTERS, BHT, CITRIC ACID, POTASSIUM SORBATE, LAURYL PEG/PPG-18/18 METHICONE, COUMARIN, HEXYL CINNAMAL, ORYZA SATIVA STARCH / RICE STARCH, PARFUM / FRAGRANCE. (C178981/1)",
    "image": "/produits/cheveux/garnier-ultra-doux-ap-avoine.webp",
    "source": "https://world.openbeautyfacts.org/product/3600541887930"
  },
  {
    "slug": "garnier-ultra-doux-ap-avocat",
    "brand": "Garnier",
    "name": "Ultra Doux après-shampooing avocat et karité",
    "category": "apres-shampoing",
    "price": 3.5,
    "volume": 200,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles",
      "crepus"
    ],
    "concerns": [
      "secs",
      "frisottis"
    ],
    "description": "Après-shampooing nourrissant sans silicones.",
    "inci": "AQUA / WATER, CETEARYL ALCOHOL, ELAEIS GUINEENSIS OIL, PALM OIL, BEHENTRlMONlUM CHLORIDE, CI 15985 / YELLOW 6, CI 19140 / YELLOW 5, STEARAMIDOPROPYL DIMETHYLAMINE, CHLORHEXIDINE DIHYDROCHLORIDE, PERSEA GRATISSIMA OIL, AVOCADO OIL, CITRIC ACID, BUTYROSPERMUM PARKII BUTTER, SHEA BUTTER, HEXYL CINNAMAL, GLYCERIN, PARFUM / FRAGRANCE (F.I.L C39789/1)",
    "image": "/produits/cheveux/garnier-ultra-doux-ap-avocat.webp",
    "source": "https://world.openbeautyfacts.org/product/3600540542069"
  },
  {
    "slug": "dove-ap-reparation",
    "brand": "Dove",
    "name": "Après-shampooing réparation intense",
    "category": "apres-shampoing",
    "price": 3.9,
    "volume": 200,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [
      "abimes"
    ],
    "description": "Démêlant aux silicones pour cheveux abîmés.",
    "inci": "Aqua, Cetearyl Alcohol, Dimethicone, Stearamidopropyl Dimethylamine, Amodimethicone, Behentrimonium Chloride, Cetrimonium Chloride, Dipropylene Glycol, Disodium EDTA, DMDM Hydantoin, Gluconolactone, Glycerin, Lactic acid, Parfum, PEG-7 Propylheptyl Ether, Phenoxyethanol, Sodium chloride, Sodium sulfate, Trehalose, Alpha-Isomethyl Ionone, Benzyl alcohol, Butylphenyl Methylpropional, Hexyl Cinnamal, Hydroxycitronellal, Linalool",
    "image": "/produits/cheveux/dove-ap-reparation.webp",
    "source": "https://world.openbeautyfacts.org/product/8717644937129"
  },
  {
    "slug": "gliss-ultimate-repair-ap",
    "brand": "Schwarzkopf",
    "name": "Gliss Ultimate Repair après-shampooing express",
    "category": "apres-shampoing",
    "price": 4.9,
    "volume": 200,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [
      "abimes"
    ],
    "description": "Après-shampooing à la kératine pour cheveux cassants.",
    "inci": "Aqua (Water, Eau), Cetearyl Alcohol, Dimethicone, Quaternium-87, Hydrolyzed Keratin, Hydrolyzed Keratin, PVP, Parfum (Fragrance), Phenoxyethanol, Polyquaternium-37, Cetrimonium Chloride, Benzophenone-4, Glycerin, Trideceth-5, Trideceth-10, Lactic Acid, Hexyl Cinnamal, Linalool, Benzyl Alcohol, Citronellol, Limonene, Potassium Sorbate, Sodium Benzoate",
    "image": "/produits/cheveux/gliss-ultimate-repair-ap.webp",
    "source": "https://world.openbeautyfacts.org/product/4015000941334"
  },
  {
    "slug": "elseve-dream-long-ap",
    "brand": "L'Oréal Paris",
    "name": "Elseve Dream Long après-shampooing",
    "category": "apres-shampoing",
    "price": 4.9,
    "volume": 200,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [
      "abimes",
      "frisottis"
    ],
    "description": "Pour cheveux longs abîmés aux pointes.",
    "inci": "Aqua / Water, Cetearyl Alcohol, Behentrimonium Chloride, Glycerin, Cetyl Esters, Isopropyl Alcohol, Amodimethicone, Phenoxyethanol, Trideceth-6, Polyquaternium-37, Caprylyl Glycol, Citric Acid, Chlorhexidine Digluconate, Linalool, Benzyl Alcohol, Benzyl Salicylate, Hexyl Cinnamal, Cetrimonium Chloride, Hydroxycitronellal, Alpha-Isomethyl Ionone, Citronellol, Coumarin, Acrylates Copolymer, Hydrolyzed Vegetable Protein, Limonene, Hydrolyzed Corn Protein, Hydrolyzed Soy Protein, Hydrolyzed Wheat Protein, CI 19140 / Yellow 5, CI 14700 / Red 4, Parfum / Fragrance",
    "image": "/produits/cheveux/elseve-dream-long-ap.webp",
    "source": "https://world.openbeautyfacts.org/product/3600524142599"
  },
  {
    "slug": "loly-bubble-smooth",
    "brand": "Les Secrets de Loly",
    "name": "Bubble Smooth après-shampooing",
    "category": "apres-shampoing",
    "price": 16.9,
    "volume": 250,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "boucles",
      "crepus",
      "ondules"
    ],
    "concerns": [
      "secs",
      "frisottis"
    ],
    "description": "Après-shampooing français pour boucles et frisures, sans silicones.",
    "inci": "AQUA, CETEARYL ALCOHOL, PRUNUS AMYGDALUS DULCIS OIL, SODIUM LACTATE, GLYCERIN, BETAINE PERMUM PARKII OIL, GOSSYPIUM HERBACEUM SEED OIL DISTEAROYLETHYL DIMONIUM CHLORIDE PARFUM, BUTYROS HYDROGENATED COCONUT OIL, GUAR HYDROXYPROPYLTRI MONIUM CHLORIDE, LEVULINIC ACID, SODIUM BENZOATE HYDROLYZED WHEAT PROTEIN, SODIUM LEVULINATE, ALOE BARBADENSIS LEAF EXTRACT, ALOE BARBADENSIS LEAF JUICE POWDER, LACTIC ACID, SODIUM HYDROXIDE",
    "image": "/produits/cheveux/loly-bubble-smooth.webp",
    "source": "https://world.openbeautyfacts.org/product/3760378511290"
  },
  {
    "slug": "olaplex-no5",
    "brand": "Olaplex",
    "name": "No.5 Bond Maintenance après-shampooing",
    "category": "apres-shampoing",
    "price": 30,
    "volume": 250,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles",
      "crepus"
    ],
    "concerns": [
      "abimes",
      "colores"
    ],
    "description": "Après-shampooing pour cheveux très abîmés, décolorés ou colorés.",
    "inci": "Water/Aqua/Eau, Cetearyl Alcohol, PPG-3 Benzyl Ether Myristate, Cetyl Alcohol, Dimethicone, Dimethiconol, Behentrimonium Chloride, Glycerin, Hydroxyethylcellulose, Hydroxypropyl Guar, Glycine Soja (Soybean) Oil, PEG-7 Glyceryl Cocoate, Amodimethicone, Disodium EDTA, Camellia Sinensis Seed Oil, Panthenol, Sodium Polyaspartate, C12-13 Alketh-23, C12-13 Alketh-3, Cetrimonium Chloride, Persea Gratissima (Avocado) Oil, Vitis Vinifera (Grape) Seed Oil, Quaternium-91, Laureth-9, Trideceth-12, Citric Acid, Butylene Glycol, Anthemis Nobilis Flower Extract, Bis-Aminopropyl Diglycol Dimaleate, Hydrolyzed Hyaluronic Acid, Tocopheryl Linoleate/Oleate, Helianthus Annuus Seed Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Hydrolyzed Vegetable Protein PG-Propyl Silanetriol, Simmondsia Chinensis (Jojoba) Esters, Glycine Soja (Soybean) Sterols, Candida Bombicola/Glucose/Methyl Rapeseedate Ferment, Euterpe Oleracea Fruit Extract, Citrus Aurantium Dulcis (Orange) Peel Oil, Citrus Limon (Lemon) Peel Oil, Citrus Grandis (Grapefruit) Fruit Extract, Potassium Sorbate, Sodium Benzoate, Benzyl Benzoate, Benzyl Alcohol, Chlorphenesin, Phenoxyethanol, Fragrance (Parfum), Limonene",
    "image": "/produits/cheveux/olaplex-no5.webp",
    "source": "https://world.openbeautyfacts.org/product/0850018802659"
  },
  {
    "slug": "fructis-hair-food-cacao",
    "brand": "Garnier",
    "name": "Fructis Hair Food masque beurre de cacao",
    "category": "masque",
    "price": 7.9,
    "volume": 390,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "ondules",
      "boucles",
      "crepus"
    ],
    "concerns": [
      "secs",
      "frisottis"
    ],
    "description": "Masque nourrissant 3-en-1 (après-shampooing, masque, sans rinçage).",
    "inci": "Water CETEARYL ALCOHOL, STEARAMIDOPROPYL DIMETHYLAMINE ISOPROPYL MYRISTATE CETYL ESTERS HELIANTHUS ANNUUS SEED OIL/ SUNFLOWER SEED OIL, SIMMONDSIA CHINENSIS SEED OIL/JOJOBA SEED OIL, COCOS NUCIFERA OIL/COCONUT OIL, THEOBROMA CACAO SEED BUTTER / COCOA SEED BUTTER BUTYROSPERMUM PARKII BUTTER/SHEA BUTTER, CAPRYLYL GLYCOL, CITRIC ACID, TARTARIC ACID SALICYLIC ACID LINALOOL, CITRONELLOL, BENZYL ALCOHOL, PARFUM / FRAGRANCE",
    "image": "/produits/cheveux/fructis-hair-food-cacao.webp",
    "source": "https://world.openbeautyfacts.org/product/3600542452656"
  },
  {
    "slug": "fructis-methode-boucles-masque",
    "brand": "Garnier",
    "name": "Fructis Méthode Boucles masque n°2",
    "category": "masque",
    "price": 7.9,
    "volume": 300,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "boucles",
      "crepus"
    ],
    "concerns": [
      "secs",
      "frisottis"
    ],
    "description": "Masque de la gamme boucles, à garder quelques minutes.",
    "inci": "Aqua/Water, Cetearyl Alcohol, Stearamidopropyl Dimethylamine, Isopropyl Myristate, Cetyl Esters, Helianthus Annuus Seed Oil/Sunflower Seed Oil, Butyrospermum Parkii Butter/Shea Butter, Glycine Soja Oil/Soybean Oil, Glycerin, Arginine, Caprylyl Glycol, Citric Acid, Tartaric Acid, Trideceth-6, Lactic Acid, Sodium Benzoate, Salicylic Acid, Benzyl Alcohol, Methyl-2-Octynoate, Coumarin, Linalool, Citronellol, Benzyl Alcohol, Parfum/Fragrance",
    "image": "/produits/cheveux/fructis-methode-boucles-masque.webp",
    "source": "https://world.openbeautyfacts.org/product/3600542635127"
  },
  {
    "slug": "elseve-glycolic-gloss-masque",
    "brand": "L'Oréal Paris",
    "name": "Elseve Glycolic Gloss masque brillance",
    "category": "masque",
    "price": 9.9,
    "volume": 290,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [
      "abimes",
      "colores"
    ],
    "description": "Masque à l'acide glycolique pour des cheveux plus lisses et brillants.",
    "inci": "AQUA / WATER, GLYCERIN, cetearyl alcohol, STEARAMIDOPROPYL DIMETHYLAMINE, PARFUM / FRAGRANCE, SORBITAN ISOSTEARATE, MYRISTYL ALCOHOL, LACTIC ACID, COCO-BETAINE, HYDROXYCITRONELLAL, SODIUM HYDROXIDE, SODIUM CHLORIDE, PHENOXYETHANOL, LIMONENE, BENZOIC ACID, LINALOOL, PINENE, BENZYL BENZOATE, LINALYL ACETATE, AMODIMETHICONE, TARTARIC ACID, CARVONE, GERANYL ACETATE, CETYL ESTERS, TETRAMETHYL ACETYLOCTAHYDRONAPHTHALENES, CITRUS LIMON PEEL OIL, CITRIC ACID, HEXYL CINNAMAL, GLYCOLIC ACID",
    "image": "/produits/cheveux/elseve-glycolic-gloss-masque.webp",
    "source": "https://world.openbeautyfacts.org/product/3600524246754"
  },
  {
    "slug": "cantu-shea-leave-in",
    "brand": "Cantu",
    "name": "Crème sans rinçage au beurre de karité",
    "category": "sans-rincage",
    "price": 9.9,
    "volume": 453,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "boucles",
      "crepus"
    ],
    "concerns": [
      "secs",
      "frisottis"
    ],
    "description": "Crème riche pour hydrater et définir les boucles et cheveux crépus.",
    "inci": "AQUA (WATER), CETEARYL ALCOHOL, CANOLA OIL, GLYCERIN, BUTYROSPERMUM PARKII (SHEA) BUTTER, DICETYLDIMONIUM CHLORIDE, PARFUM (FRAGRANCE), BEHENTRIMONIUM METHOSULFATE, OLEA EUROPAEA (OLIVE) FRUIT OIL, CAPRYLOYL GLYCERIN/SEBACIC ACID COPOLYMER, PROPYLENE GLYCOL, DIHEPTYL SUCCINATE, PHENOXYETHANOL, ETHYLHEXYLGLYCERIN, POLYQUATERNIUM-10, SODIUM CHLORIDE, DISODIUM EDTA, CITRIC ACID, PROPYLENE GLYCOL DICAPRYLATE/DICAPRATE, PPG-1 TRIDECETH-6, PANTHENOL, PENTAERYTHRITYL TETRACAPRYLATE/TETRACAPRATE, CITRUS AURANTIUM DULCIS (ORANGE) PEEL OIL, HYDROXYETHYLCELLULOSE, SODIUM HYALURONATE, ALOE BARBADENSIS (ALOE) LEAF JUICE, POLYQUATERNIUM-37, HYDROLYZED COLLAGEN, HYDROLYZED WHEAT PROTEIN PG-PROPYL SILANETRIOL, HYDROLYZED WHEAT PROTEIN, SALVIA OFFICINALIS (SAGE) LEAF EXTRACT, URTICA DIOICA (NETTLE) EXTRACT, ROSMARINUS OFFICINALIS (ROSEMARY) LEAF EXTRACT, ACHILLEA MILLEFOLIUM (YARROW) EXTRACT, ACTINIDIA CHINENSIS (KIW FRUIT EXTRACT, SILK AMINO ACIDS, LACTOBACILLUS FERMENT BENZYL ALCOHOL, POTASSIUM SORBATE, SODIUM BENZOATE SODIUM FERROCYANIDE, SODIUM SULFITE, BENZYL SALICYLATE CITRAL, COUMARIN, HEXYL CINNAMAL, LIMONENE, LINALOOL 9 5601700012 8 C3020004LBFR3-1 Distributed by: pdc brands 12m Stamford, CT 06902 (800) 887-2738",
    "image": "/produits/cheveux/cantu-shea-leave-in.webp",
    "source": "https://world.openbeautyfacts.org/product/0856017000126"
  },
  {
    "slug": "as-i-am-leave-in",
    "brand": "As I Am",
    "name": "Leave-in conditioner classic",
    "category": "sans-rincage",
    "price": 13.9,
    "volume": 237,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "boucles",
      "crepus"
    ],
    "concerns": [
      "secs"
    ],
    "description": "Soin sans rinçage hydratant pour cheveux texturés.",
    "inci": "Aqua/Water/Eau, Cetearyl Alcohol, Cetyl Alcohol, Cocos Nucifera (Coconut) Fruit Extract, Phyllanthus Emblica Fruit Extract, Beta Vulgaris (Beet) Root Extract, Phytosterols, Serenoa Serrulala Fruit Extract, Camellia Sinensis Leaf Extract, Glycerin, Pyrus Malus (Apple) Fruit Extract, Citrus Limon (Lemon) Peel Extract, Saccharum Officinarum (Sugarcane) Extract, Belaine, Behentrimonium Methosulfate, Stearamidopropyl Dimethylamine, Citric Acid, Phenoxyethanol, Caprylyl Glycol, Potassium Sorbate, Polyacrylamide, Fragrance/Parfum, Anise Alcohol, Coumarin, Limonene",
    "image": "/produits/cheveux/as-i-am-leave-in.webp",
    "source": "https://world.openbeautyfacts.org/product/0858380002011"
  },
  {
    "slug": "elseve-cica-repair-sans-rincage",
    "brand": "L'Oréal Paris",
    "name": "Elseve Cica Repair soin sans rinçage",
    "category": "sans-rincage",
    "price": 8.9,
    "volume": 150,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [
      "abimes"
    ],
    "description": "Soin anti-casse aux silicones pour les pointes abîmées.",
    "inci": "AQUA / WATER DIMETHICONE, CETEARYL ALCOHOL, PHENYL TRIMETHICONE, AMODIMETHICONE, PHENOXYETHANOL, STEARETH-20, ACETIC ACID, PPG-1 TRIDECETH-6, TRIDECETH-5, TRIDECETH-10, POLYQUATERNIUM-37, CHLORHEXIDINE DIGLUCONATE, CALENDULA OFFICINALIS FLOWER EXTRACT, DIMETHICONOL, LIMONENE, LINALOOL, BENZYL SALICYLATE, BENZYL ALCOHOL, PROPYLENE GLYCOL DICAPRYLATE/DICAPRATE, PROPYLENE GLYCOL, 2-OLEAMIDO-1, 3-OCTADECANEDIOL, ALPHA-ISOMETHYL IONONE, GERANIOL, CETYL HYDROXYETHYLCELLULOSE, BUTYLPHENYL METHYLPROPIONAL, CITRONELLOL, HEXYL CINNAMAL, GLYCERIN, PARFUM / FRAGRANCE",
    "image": "/produits/cheveux/elseve-cica-repair-sans-rincage.webp",
    "source": "https://world.openbeautyfacts.org/product/3600523560509"
  },
  {
    "slug": "loly-boost-curl",
    "brand": "Les Secrets de Loly",
    "name": "Boost Curl gelée hydratante",
    "category": "sans-rincage",
    "price": 9.9,
    "volume": 100,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "ondules",
      "boucles",
      "crepus"
    ],
    "concerns": [
      "frisottis",
      "volume"
    ],
    "description": "Gelée légère qui définit les boucles sans les alourdir.",
    "inci": "AQUA, DEHYDROXANTHAN GUM, PARFUM, PANTHENOL, XYLITYLGLUCOSIDE, ANHYDROXYLITOL, XYLITOL, GLUCOSE, BENZYL ALCOHOL, DEHYDROACETIC ACID, LINALOOL",
    "image": "/produits/cheveux/loly-boost-curl.webp",
    "source": "https://world.openbeautyfacts.org/product/3760378510415"
  },
  {
    "slug": "elseve-huile-extraordinaire",
    "brand": "L'Oréal Paris",
    "name": "Elseve Huile Extraordinaire",
    "category": "huile",
    "price": 9.9,
    "volume": 100,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules",
      "boucles"
    ],
    "concerns": [
      "frisottis",
      "secs"
    ],
    "description": "Huile légère aux silicones pour discipliner les pointes.",
    "inci": "isododecane, dimethicone, cocos nucifera oil, coconut oil, hydrogenated jojoba oil, anise alcohol, limonene, simmondsia chinensis seed oil, jojoba seed oil, linalool, coumarin, hexyl cinnamal, parfum, fragrance",
    "image": "/produits/cheveux/elseve-huile-extraordinaire.webp",
    "source": "https://world.openbeautyfacts.org/product/3600522410874"
  },
  {
    "slug": "garnier-huile-merveilleuse",
    "brand": "Garnier",
    "name": "Ultra Doux huile merveilleuse argan et camélia",
    "category": "huile",
    "price": 6.9,
    "volume": 150,
    "scalp": [
      "gras",
      "normal",
      "sec",
      "sensible"
    ],
    "hair": [
      "lisses",
      "ondules"
    ],
    "concerns": [
      "frisottis",
      "secs"
    ],
    "description": "Huile sèche petit prix pour les longueurs.",
    "inci": "cyclopentasiloxane, dimethiconol, argania spinosa oil/argania spinosa kernel oil, ethylhexyl methoxycinnamate, camellia oleifera seed oil, limonene, linalool, benzyl alcohol, geraniol, citronellol, hexyl cinnamal, parfum / fragrance. (FIL C51607/1)",
    "image": "/produits/cheveux/garnier-huile-merveilleuse.webp",
    "source": "https://world.openbeautyfacts.org/product/3600541204638"
  },
  {
    "slug": "centifolia-ricin",
    "brand": "Centifolia",
    "name": "Huile vierge de ricin bio",
    "category": "huile",
    "price": 8.9,
    "volume": 200,
    "scalp": [
      "sec",
      "normal"
    ],
    "hair": [
      "boucles",
      "crepus",
      "ondules"
    ],
    "concerns": [
      "secs",
      "chute"
    ],
    "description": "Huile pure et épaisse, en bain d'huile avant le shampooing.",
    "inci": "Ricinus Communis Oil",
    "image": "/produits/cheveux/centifolia-ricin.webp",
    "source": "https://world.openbeautyfacts.org/product/3537090017078"
  }
];
