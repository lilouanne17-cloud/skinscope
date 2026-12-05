/** Format commun à toutes les photos de suivi : portrait 3:4, pour pouvoir les superposer. */
export const PHOTO_W = 600;
export const PHOTO_H = 800;

/** Dessine une source recadrée au centre en 3:4 et renvoie un JPEG compressé (data URL). */
export function cropToPortrait(src: CanvasImageSource, w: number, h: number, mirror = false): string {
  const ratio = PHOTO_W / PHOTO_H;
  let sw = w;
  let sh = w / ratio;
  if (sh > h) {
    sh = h;
    sw = h * ratio;
  }
  const scale = Math.min(1, PHOTO_W / sw);
  const c = document.createElement("canvas");
  c.width = Math.round(sw * scale);
  c.height = Math.round(sh * scale);
  const ctx = c.getContext("2d")!;
  if (mirror) {
    ctx.translate(c.width, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(src, (w - sw) / 2, (h - sh) / 2, sw, sh, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.72);
}

export async function compressPhoto(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    return cropToPortrait(img, img.naturalWidth, img.naturalHeight);
  } finally {
    URL.revokeObjectURL(url);
  }
}
