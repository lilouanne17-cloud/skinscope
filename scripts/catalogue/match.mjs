// Classe les fiches Open Beauty Facts téléchargées (dossier passé en argument) pour chaque produit de list.mjs.
import fs from "node:fs";
import path from "node:path";
import { LIST } from "./list.mjs";
const dir = process.argv[2];
const norm = (s = "") => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const all = new Map();
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
  try { for (const p of JSON.parse(fs.readFileSync(path.join(dir, f))).products ?? []) all.set(p.code, p); } catch {}
}
const pick = {};
for (const it of LIST) {
  const bw = new Set(norm(it.brand).split(/[^a-z0-9]+/));
  const kw = norm(it.q).split(/[^a-z0-9%]+/).filter((w) => w.length > 1 && !bw.has(w));
  const brandKey = norm(it.brand).replace(/[^a-z]/g, "").slice(0, 5);
  const cands = [...all.values()]
    .filter((p) => norm(p.brands).replace(/[^a-z]/g, "").includes(brandKey))
    .map((p) => {
      const name = norm([p.product_name, p.product_name_fr, p.product_name_en].join(" "));
      const inci = p.ingredients_text_en || p.ingredients_text || p.ingredients_text_fr || "";
      const hit = kw.filter((w) => name.includes(w)).length;
      return { p, name: p.product_name_fr || p.product_name || p.product_name_en, inci, hit, score: hit / kw.length + (inci.length > 40 ? 0.3 : 0) + (p.image_front_url ? 0.3 : 0) + Math.min(0.2, (p.unique_scans_n || 0) / 100) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
  console.log(`\n## ${it.slug}  [${kw.join(" ")}]`);
  cands.forEach((c) => console.log(`  ${c.p.code} | ${c.name} | ${c.p.quantity ?? ""} | inci ${c.inci.length} | img ${c.p.image_front_url ? "y" : "n"} | ${c.score.toFixed(2)}`));
}
