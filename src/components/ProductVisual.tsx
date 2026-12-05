import type { Category } from "@/lib/types";

/** Palette par marque : fond, flacon, bouchon, étiquette. */
const BRAND_STYLE: Record<string, { bg: [string, string]; body: string; cap: string; label: string; ink: string }> = {
  "Basique.": { bg: ["#f3f1ee", "#e4e0da"], body: "#ffffff", cap: "#2b2522", label: "#f4f2ef", ink: "#2b2522" },
  "Ondine Paris": { bg: ["#f6efe4", "#e9dcc6"], body: "#fbf6ee", cap: "#b89458", label: "#efe3cd", ink: "#7a5c2e" },
  "Kōri Seoul": { bg: ["#e8f3ef", "#d3e8e0"], body: "#f7fcfa", cap: "#7fb3a2", label: "#dcefe8", ink: "#3d6f60" },
  "Lumen Derm": { bg: ["#eaf0f7", "#d6e2ef"], body: "#ffffff", cap: "#4f6f99", label: "#e3ebf5", ink: "#34507a" },
  "Atelier Sève": { bg: ["#eef0e6", "#dde2cf"], body: "#c8a06a", cap: "#3f4a30", label: "#f3ecdf", ink: "#3f4a30" },
  Botanéa: { bg: ["#f7ebe4", "#efd7c9"], body: "#fff8f3", cap: "#c2765a", label: "#f6e1d6", ink: "#8d4a33" },
  "Le Petit Flacon": { bg: ["#fbe9ee", "#f5d3dd"], body: "#ffffff", cap: "#e0889f", label: "#fbe1e8", ink: "#a24862" },
};
const DEFAULT_STYLE = { bg: ["#fbe9e4", "#efe7e2"] as [string, string], body: "#ffffff", cap: "#c2654f", label: "#fbe9e4", ink: "#9e4d3b" };

type Shape = "dropper" | "jar" | "pump" | "tube" | "bottle" | "eyetube";

const SHAPE: Record<Category, Shape> = {
  serum: "dropper",
  hydratant: "jar",
  masque: "jar",
  demaquillant: "pump",
  nettoyant: "pump",
  spf: "tube",
  tonique: "bottle",
  exfoliant: "bottle",
  "contour-yeux": "eyetube",
};

/** Illustration de flacon selon la catégorie et la marque (remplace les photos tant que le catalogue est fictif). */
export function brandStyle(brand?: string) {
  return (brand && BRAND_STYLE[brand]) || DEFAULT_STYLE;
}

/** Rendu studio du flacon (public/packshots, généré par scripts/packshots). */
export function packshotSrc(category: Category, brand?: string) {
  if (!brand || !BRAND_STYLE[brand]) return null;
  const b = brand.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `/packshots/${b}-${category}.webp`;
}

export function ProductVisual({ category, brand, className = "", bare = false, sizes = "120px" }: { category: Category; brand?: string; className?: string; bare?: boolean; sizes?: string }) {
  const s = (brand && BRAND_STYLE[brand]) || DEFAULT_STYLE;
  const src = packshotSrc(category, brand);
  if (src) {
    const img = <img src={src} srcSet={`${src.replace(".webp", "-s.webp")} 320w, ${src} 900w`} sizes={sizes} alt="" loading="lazy" decoding="async" draggable={false} className={bare ? `object-contain ${className}` : "h-full w-full object-contain"} />;
    if (bare) return img;
    return (
      <div className={`overflow-hidden rounded-xl ${className}`} style={{ background: `linear-gradient(135deg, ${s.bg[0]}, ${s.bg[1]})` }}>
        {img}
      </div>
    );
  }
  const id = `g-${category}-${(brand ?? "x").replace(/\W/g, "")}`;
  const initial = (brand ?? "S").replace(/[^A-Za-zÀ-ÿ]/g, "").slice(0, 1).toUpperCase();
  const stroke = "rgba(43,37,34,.12)";

  return (
    <div className={bare ? className : `overflow-hidden rounded-xl ${className}`}>
      <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label="Illustration du produit">
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={s.bg[0]} />
            <stop offset="1" stopColor={s.bg[1]} />
          </linearGradient>
          <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity=".0" />
            <stop offset=".25" stopColor="#fff" stopOpacity=".55" />
            <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {!bare && <rect width="100" height="100" fill={`url(#${id}-bg)`} />}
        <ellipse cx="50" cy="88" rx="26" ry="4" fill="#000" opacity=".07" />

        {SHAPE[category] === "dropper" && (
          <g>
            <rect x="44" y="12" width="12" height="14" rx="6" fill={s.cap} />
            <rect x="40" y="25" width="20" height="9" rx="2" fill={s.cap} opacity=".85" />
            <rect x="33" y="33" width="34" height="54" rx="9" fill={s.body} stroke={stroke} />
            <rect x="38" y="50" width="24" height="22" rx="2" fill={s.label} />
            <text x="50" y="65" textAnchor="middle" fontSize="11" fontFamily="Georgia, serif" fill={s.ink}>{initial}</text>
            <rect x="33" y="33" width="34" height="54" rx="9" fill={`url(#${id}-shine)`} />
          </g>
        )}
        {SHAPE[category] === "jar" && (
          <g>
            <rect x="24" y="40" width="52" height="14" rx="4" fill={s.cap} />
            <rect x="22" y="52" width="56" height="35" rx="8" fill={s.body} stroke={stroke} />
            <rect x="30" y="60" width="40" height="18" rx="2" fill={s.label} />
            <text x="50" y="73" textAnchor="middle" fontSize="11" fontFamily="Georgia, serif" fill={s.ink}>{initial}</text>
            <rect x="22" y="52" width="56" height="35" rx="8" fill={`url(#${id}-shine)`} />
          </g>
        )}
        {SHAPE[category] === "pump" && (
          <g>
            <rect x="46" y="10" width="20" height="5" rx="2.5" fill={s.cap} />
            <rect x="47" y="14" width="6" height="10" fill={s.cap} />
            <rect x="42" y="23" width="16" height="9" rx="2" fill={s.cap} />
            <rect x="34" y="31" width="32" height="56" rx="7" fill={s.body} stroke={stroke} />
            <rect x="38" y="47" width="24" height="26" rx="2" fill={s.label} />
            <text x="50" y="64" textAnchor="middle" fontSize="11" fontFamily="Georgia, serif" fill={s.ink}>{initial}</text>
            <rect x="34" y="31" width="32" height="56" rx="7" fill={`url(#${id}-shine)`} />
          </g>
        )}
        {SHAPE[category] === "tube" && (
          <g>
            <path d="M36 14 h28 l-3 54 h-22 z" fill={s.body} stroke={stroke} />
            <rect x="36" y="11" width="28" height="5" rx="1" fill={s.body} stroke={stroke} />
            <rect x="40" y="67" width="20" height="19" rx="3" fill={s.cap} />
            <rect x="41" y="28" width="18" height="24" rx="2" fill={s.label} />
            <text x="50" y="44" textAnchor="middle" fontSize="11" fontFamily="Georgia, serif" fill={s.ink}>{initial}</text>
            <path d="M36 14 h28 l-3 54 h-22 z" fill={`url(#${id}-shine)`} />
          </g>
        )}
        {SHAPE[category] === "bottle" && (
          <g>
            <rect x="42" y="12" width="16" height="13" rx="2" fill={s.cap} />
            <path d="M44 25 h12 v6 q11 4 11 14 v36 q0 6 -6 6 h-22 q-6 0 -6 -6 v-36 q0 -10 11 -14 z" fill={s.body} stroke={stroke} />
            <rect x="38" y="50" width="24" height="24" rx="2" fill={s.label} />
            <text x="50" y="66" textAnchor="middle" fontSize="11" fontFamily="Georgia, serif" fill={s.ink}>{initial}</text>
            <path d="M44 25 h12 v6 q11 4 11 14 v36 q0 6 -6 6 h-22 q-6 0 -6 -6 v-36 q0 -10 11 -14 z" fill={`url(#${id}-shine)`} />
          </g>
        )}
        {SHAPE[category] === "eyetube" && (
          <g>
            <circle cx="50" cy="16" r="5" fill="#d9d4cf" stroke={stroke} />
            <rect x="45" y="18" width="10" height="9" fill="#cfc8c1" />
            <rect x="38" y="26" width="24" height="61" rx="6" fill={s.body} stroke={stroke} />
            <rect x="41" y="44" width="18" height="24" rx="2" fill={s.label} />
            <text x="50" y="60" textAnchor="middle" fontSize="10" fontFamily="Georgia, serif" fill={s.ink}>{initial}</text>
            <rect x="38" y="78" width="24" height="9" rx="2" fill={s.cap} />
            <rect x="38" y="26" width="24" height="61" rx="6" fill={`url(#${id}-shine)`} />
          </g>
        )}
      </svg>
    </div>
  );
}
