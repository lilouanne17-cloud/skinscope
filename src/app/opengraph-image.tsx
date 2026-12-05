import { ImageResponse } from "next/og";

export const alt = "Peaussibilité : la skincare expliquée simplement";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Aperçu affiché quand un lien du site est partagé (WhatsApp, Instagram, iMessage…). */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#fdf6f3", fontFamily: "Georgia, serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ width: 84, height: 84, borderRadius: 22, background: "#c2654f", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="56" height="56" viewBox="0 0 24 24">
              <rect x="9.3" y="2.6" width="5.4" height="2.4" rx=".7" fill="#fff" />
              <path d="M10.4 5.4h3.2v3.1c2.3.9 3.9 3 3.9 5.5v3.4a3 3 0 0 1-3 3H9.5a3 3 0 0 1-3-3V14c0-2.5 1.6-4.6 3.9-5.5z" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M7.4 14.6h9.2v2.8a2.1 2.1 0 0 1-2.1 2.1h-5a2.1 2.1 0 0 1-2.1-2.1z" fill="#fff" />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 72, color: "#2b2522" }}><span style={{ color: "#c2654f" }}>Peau</span>ssibilité</div>
        </div>
        <div style={{ marginTop: 30, fontSize: 60, lineHeight: 1.15, color: "#c2654f", maxWidth: 900 }}>
          La skincare expliquée simplement.
        </div>
        <div style={{ marginTop: 30, fontSize: 30, color: "#57534e" }}>
          Du premier sérum à la routine experte : ingrédients décodés, routine selon votre budget.
        </div>
      </div>
    ),
    size,
  );
}
