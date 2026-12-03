// Copie les fichiers du lecteur de texte (OCR) dans public/ocr pour les servir depuis le site
// lui-même, sans dépendre d'un CDN externe. Lancé automatiquement avant `next build` et `next dev`.
import { cpSync, mkdirSync } from "node:fs";

const out = "public/ocr";
mkdirSync(`${out}/core`, { recursive: true });
mkdirSync(`${out}/lang`, { recursive: true });
cpSync("node_modules/tesseract.js/dist/worker.min.js", `${out}/worker.min.js`);
for (const f of ["tesseract-core-lstm.wasm.js", "tesseract-core-simd-lstm.wasm.js"]) {
  cpSync(`node_modules/tesseract.js-core/${f}`, `${out}/core/${f}`);
}
cpSync("node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz", `${out}/lang/eng.traineddata.gz`);
console.log("OCR : fichiers copiés dans public/ocr");
