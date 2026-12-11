/**
 * Nettoie le texte brut lu par OCR sur un emballage pour n'en garder que la liste INCI.
 */
export function extractInci(text: string): string {
  let t = text.replace(/\r/g, "");
  // Début : après le dernier « Ingredients / Ingrédients / INCI / Composition »
  const start = [...t.matchAll(/(ingr[eé]dients?|ingredientes|zutaten|inci|composition)\s*[:：.]?/gi)].pop();
  if (start) t = t.slice(start.index! + start[0].length);
  // Fin : mentions qui suivent généralement la liste
  const end = t.search(/\b(made in|fabriqu[ée]|lot\b|pao\b|exp\b|www\.|distribu[ée]|precaution|précaution|mode d'emploi|conseils|\d+\s?ml\b|\d+\s?g\b)/i);
  if (end > 20) t = t.slice(0, end);
  return t
    .replace(/-\n/g, "-") // mot coupé en fin de ligne (ex. 1,2-Hexanediol)
    .replace(/\n+/g, " ")
    .replace(/[•·;|]/g, ",")
    .replace(/\.\s+(?=[A-Z])/g, (m, off, s) => (/denat$/i.test(s.slice(Math.max(0, off - 5), off)) ? m : ", ")) // virgules lues comme des points
    .replace(/\s*,\s*/g, ", ")
    .replace(/(,\s*){2,}/g, ", ")
    .replace(/\s{2,}/g, " ")
    .replace(/^[\s,.:]+|[\s,.]+$/g, "")
    .trim();
}

/** Redimensionne et passe en niveaux de gris contrastés pour améliorer la lecture. */
export async function prepareImage(file: File): Promise<HTMLCanvasElement> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    const scale = Math.min(1, 2200 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * scale);
    c.height = Math.round(img.height * scale);
    const ctx = c.getContext("2d")!;
    ctx.drawImage(img, 0, 0, c.width, c.height);
    const d = ctx.getImageData(0, 0, c.width, c.height);
    let min = 255, max = 0;
    const g = new Uint8ClampedArray(d.data.length / 4);
    for (let i = 0; i < g.length; i++) {
      const v = 0.299 * d.data[i * 4] + 0.587 * d.data[i * 4 + 1] + 0.114 * d.data[i * 4 + 2];
      g[i] = v;
      if (v < min) min = v;
      if (v > max) max = v;
    }
    const range = Math.max(1, max - min);
    for (let i = 0; i < g.length; i++) {
      const v = ((g[i] - min) / range) * 255;
      d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v;
    }
    ctx.putImageData(d, 0, 0);
    return c;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Lit la liste d'ingrédients sur une photo (dans le navigateur, rien n'est envoyé). */
export async function readInci(
  file: File,
  onProgress: (progress: number, label: string) => void,
): Promise<{ inci: string; raw: string }> {
  onProgress(0, "Préparation de la photo…");
  const canvas = await prepareImage(file);
  onProgress(0.05, "Chargement du lecteur de texte…");
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("eng", 1, {
    // Fichiers servis par le site lui-même (voir scripts/copy-ocr.mjs)
    workerPath: "/ocr/worker.min.js",
    corePath: "/ocr/core",
    langPath: "/ocr/lang",
    logger: (m: { status: string; progress: number }) => {
      if (m.status === "recognizing text") onProgress(m.progress, "Lecture des ingrédients…");
    },
  });
  const { data } = await worker.recognize(canvas);
  await worker.terminate();
  return { inci: extractInci(data.text), raw: data.text.trim() };
}
