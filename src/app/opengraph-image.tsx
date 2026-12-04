import { ImageResponse } from "next/og";

export const alt = "SkinScope : décodez votre skincare";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Aperçu affiché quand un lien du site est partagé (WhatsApp, Instagram, iMessage…). */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#fdf6f3", fontFamily: "Georgia, serif" }}>
        <div style={{ display: "flex", fontSize: 64, color: "#2b2522" }}>
          Skin<span style={{ color: "#c2654f" }}>Scope</span>
        </div>
        <div style={{ marginTop: 30, fontSize: 52, lineHeight: 1.2, color: "#2b2522", maxWidth: 900 }}>
          Décodez ce que vous mettez sur votre peau.
        </div>
        <div style={{ marginTop: 30, fontSize: 30, color: "#57534e" }}>
          Analyse des ingrédients · Routine selon votre budget · Associations de soins
        </div>
      </div>
    ),
    size,
  );
}
