// Télécharge photo + INCI des produits cheveux et génère src/data/hair-products.ts + public/produits/cheveux/*.webp
// Usage : node scripts/catalogue/build-hair.mjs
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import { HAIR_LIST } from "./hair-list.mjs";
const sharp = createRequire(import.meta.url)("sharp");
const curl = (url, binary = false) => execFileSync("curl", ["-sL", "--max-time", "60", "-A", "PeaussibilityCatalogue/1.0", url], { encoding: binary ? "buffer" : "utf8", maxBuffer: 50e6 });
const product = (code) => JSON.parse(curl(`https://world.openbeautyfacts.org/api/v2/product/${code}.json?fields=code,ingredients_text,ingredients_text_en,ingredients_text_fr,image_front_url`)).product;

const cleanInci = (raw) => {
  let s = raw.replace(/&quot;/g, ",").replace(/&amp;/g, "&").replace(/&#39;/g, "'");
  const k = s.search(/ingr[ée]dients?(\s*\/\s*ingr\p{L}*)?\s*:/iu);
  if (k >= 0) s = s.slice(k);
  s = s.split(/\(F\.I\.L\.|www\.|Made in|Fabriqué/i)[0];
  s = s.replace(/[•·]/g, ",");
  if ((s.match(/\.\s/g) || []).length > 3 && (s.match(/\.\s/g) || []).length >= (s.match(/,/g) || []).length) s = s.replace(/\.\s+/g, ", ");
  if ((s.match(/,/g) || []).length < 3) s = s.replace(/\s{2,}/g, ", ");
  return s.replace(/\r?\n/g, " ").replace(/^[\d\s\-]+(?=\p{L})/u, "").replace(/(\p{L}) ?- (\p{Ll})/gu, "$1$2").replace(/^[\s,]+/, "").replace(/([A-Z]{4,}) - ([A-Z]{3,})\b/g, (m, a, b) => /^(WATER|EAU|AQUA)$/.test(b) ? m : a + b)
    .replace(/^\s*(ingr[ée]dients?)\s*[:\-]?\s*/i, "")
    .replace(/_/g, "").replace(/\s+/g, " ").replace(/\s*,\s*/g, ", ").replace(/(,\s*)+/g, ", ").replace(/[.,]\s*$/, "").replace(/^[\s,]*(\/\s*ingr\p{L}*\s*:)?[\s,]*/iu, "").trim();
};

fs.mkdirSync("public/produits/cheveux", { recursive: true });
const out = [];
for (const it of HAIR_LIST) {
  const p = product(it.code);
  const inci = it.inciFix ?? cleanInci(p.ingredients_text_en || p.ingredients_text || p.ingredients_text_fr || "");
  if (inci.length < 15) { console.error("INCI manquante :", it.slug); continue; }
  const url = (p.image_front_url || "").replace(/\.400\.jpg$/, ".full.jpg");
  if (!url) { console.error("Photo manquante :", it.slug); continue; }
  let buf = curl(url, true);
  if (buf.length < 2000) buf = curl(p.image_front_url, true);
  await sharp(buf).rotate().resize(720, 720, { fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toFile(`public/produits/cheveux/${it.slug}.webp`);
  const { code, inciFix, ...rest } = it;
  out.push({ ...rest, inci, image: `/produits/cheveux/${it.slug}.webp`, source: `https://world.openbeautyfacts.org/product/${code}` });
  console.log("ok", it.slug, inci.length);
}
fs.writeFileSync("src/data/hair-products.ts", `import type { HairProduct } from "@/lib/hair";

/**
 * Catalogue cheveux : vrais produits vendus en France.
 * Photos et listes d'ingrédients : Open Beauty Facts (https://world.openbeautyfacts.org),
 * photos sous licence CC BY-SA 3.0, données sous licence ODbL. Généré par scripts/catalogue/build-hair.mjs.
 * Prix : prix public indicatif en France, peut varier selon le magasin.
 */
export const HAIR_PRODUCTS: HairProduct[] = ${JSON.stringify(out, null, 2)};
`);
console.log(out.length, "produits cheveux écrits");
