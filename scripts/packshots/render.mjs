// Génère public/packshots/<marque>-<categorie>.webp
// Usage : npx esbuild scripts/packshots/scene.js --bundle --format=iife --outfile=<tmp>/scene.js && node scripts/packshots/render.mjs <tmp>/scene.js [marque] [categorie]
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import fs from "node:fs";
import path from "node:path";

const [, , bundle, onlyBrand, onlyCat] = process.argv;
const root = process.cwd();
const out = path.join(root, "public/packshots");
fs.mkdirSync(out, { recursive: true });
const font = (p) => fs.readFileSync(path.join(root, "node_modules/@fontsource-variable", p)).toString("base64");
const ff = (fam, file, style, range) => `@font-face{font-family:${fam};font-style:${style};font-weight:100 900;src:url(data:font/woff2;base64,${font(file)}) format("woff2");${range ? `unicode-range:${range};` : ""}}`;
const css = [
  ff("Inter", "inter/files/inter-latin-wght-normal.woff2", "normal"),
  ff("Inter", "inter/files/inter-latin-ext-wght-normal.woff2", "normal", "U+0100-024F"),
  ff("Fraunces", "fraunces/files/fraunces-latin-wght-normal.woff2", "normal"),
  ff("Fraunces", "fraunces/files/fraunces-latin-wght-italic.woff2", "italic"),
].join("");
export const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const pg = await b.newPage();
pg.on("pageerror", (e) => console.error(e.message));
await pg.setContent(`<style>${css}body{margin:0}</style><span style="font-family:Inter">a ō</span><span style="font-family:Fraunces">a<i>a</i></span>`);
await pg.evaluate(async () => { await Promise.all(["400 20px Inter", "300 20px Inter", "700 20px Inter", "500 20px Fraunces", "italic 400 20px Fraunces"].map((f) => document.fonts.load(f, "aō"))); });
await pg.addScriptTag({ content: fs.readFileSync(bundle, "utf8") });
const { brands, cats } = await pg.evaluate(() => ({ brands: window.BRANDS, cats: window.CATS }));
for (const br of brands) for (const c of cats) {
  if ((onlyBrand && br !== onlyBrand) || (onlyCat && c !== onlyCat)) continue;
  const [big, small] = await pg.evaluate(([x, y]) => window.render(x, y), [br, c]);
  const file = path.join(out, `${slug(br)}-${c}.webp`);
  fs.writeFileSync(file, Buffer.from(big.split(",")[1], "base64"));
  fs.writeFileSync(file.replace(/\.webp$/, "-s.webp"), Buffer.from(small.split(",")[1], "base64"));
  console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + " ko");
}
await b.close();
