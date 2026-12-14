// Télécharge photo + INCI depuis Open Beauty Facts et génère src/data/products.ts + public/produits/*.webp
// Usage : node scripts/catalogue/build.mjs   (passe par curl, qui respecte le proxy réseau)
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import { LIST } from "./list.mjs";
const sharp = createRequire(import.meta.url)("sharp");
const UA = "SkinScopeCatalogue/1.0";
const curl = (url, binary = false) => execFileSync("curl", ["-sL", "--max-time", "60", "-A", UA, url], { encoding: binary ? "buffer" : "utf8", maxBuffer: 50e6 });
const product = (code) => JSON.parse(curl(`https://world.openbeautyfacts.org/api/v2/product/${code}.json?fields=code,product_name,brands,quantity,ingredients_text,ingredients_text_en,ingredients_text_fr,image_front_url,images,lang`)).product;

const cleanInci = (raw) => {
  let s = raw.replace(/&quot;/g, ",").replace(/&amp;/g, "&").replace(/&#39;/g, "'");
  // Texte avant « Ingredients: » (contenance, numéros de lot…)
  const k = s.search(/ingr[ée]dients?(\s*\/\s*ingr\p{L}*)?\s*:/iu);
  if (k > 0) s = s.slice(k);
  // Mentions légales collées en fin de liste (F.I.L., adresse, site web)
  s = s.split(/\(F\.I\.L\.|www\.|Made in|Fabriqué/i)[0];
  // Listes séparées par des points au lieu de virgules
  if (!s.includes(",") && (s.match(/\.\s/g) || []).length > 3) s = s.replace(/\.\s+/g, ", ");
  return s.replace(/\r?\n/g, " ").replace(/^[\d\s\-]+(?=\p{L})/u, "").replace(/(\p{L}) ?- (\p{Ll})/gu, "$1$2").replace(/^[\s,]+/, "").replace(/([A-Z]{4,}) - ([A-Z]{3,})\b/g, (m, a, b) => /^(WATER|EAU|AQUA)$/.test(b) ? m : a + b)
    .replace(/^\s*(ingr[ée]dients?|ingredientes|zutaten|composition)\s*[:\-]?\s*/i, "")
    .replace(/_/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*,\s*/g, ", ")
    .replace(/(,\s*)+/g, ", ")
    .replace(/\.\s*$/, "")
    .replace(/^[\s,]*(\/\s*ingr\p{L}*\s*:)?[\s,]*/iu, "").trim();
};

fs.mkdirSync("public/produits", { recursive: true });
const out = [];
for (const it of LIST) {
  const p = product(it.code);
  const ip = it.inciCode ? product(it.inciCode) : p;
  // inciFix : liste de la fiche, débarrassée à la main du texte parasite lu sur l'emballage (aucun ingrédient ajouté)
  const inci = it.inciFix ?? cleanInci(ip.ingredients_text_en || ip.ingredients_text || ip.ingredients_text_fr || "");
  if (inci.length < 40) { console.error("INCI manquante :", it.slug); continue; }
  // Photo pleine taille (l'URL .400. donne une miniature)
  const url = (p.image_front_url || "").replace(/\.400\.jpg$/, ".full.jpg");
  if (!url) { console.error("Photo manquante :", it.slug); continue; }
  let buf = curl(url, true);
  if (buf.length < 2000) buf = curl(p.image_front_url, true);
  await sharp(buf).rotate().resize(720, 720, { fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toFile(`public/produits/${it.slug}.webp`);
  await sharp(buf).rotate().resize(240, 240, { fit: "inside", withoutEnlargement: true }).webp({ quality: 78 }).toFile(`public/produits/${it.slug}-s.webp`);
  const { code, inciCode, inciFix, ...rest } = it;
  out.push({ ...rest, inci, image: `/produits/${it.slug}.webp`, source: `https://world.openbeautyfacts.org/product/${it.code}` });
  console.log("ok", it.slug, inci.length, Math.round(fs.statSync(`public/produits/${it.slug}.webp`).size / 1024) + " ko");
}

const ts = `import type { Product } from "@/lib/types";

/**
 * Catalogue : vrais produits vendus en France.
 * Photos et listes d'ingrédients : Open Beauty Facts (https://world.openbeautyfacts.org),
 * photos sous licence CC BY-SA 3.0, données sous licence ODbL. Généré par scripts/catalogue/build.mjs.
 * Prix : prix public indicatif en France, peut varier selon le magasin.
 */
export const PRODUCTS: Product[] = ${JSON.stringify(out, null, 2)};

export const PRODUCT_BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));
`;
fs.writeFileSync("src/data/products.ts", ts);
console.log(out.length, "produits écrits");
