import { HAIR_PRODUCTS } from "@/data/hair-products";
import type { MetadataRoute } from "next";
import { INGREDIENTS } from "@/data/ingredients";
import { PRODUCTS } from "@/data/products";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.peaussibility.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/produits", "/produits/cheveux", "/ingredients", "/ingredients/cheveux", "/analyser", "/routine", "/routine/cheveux", "/tarifs", "/confidentialite"];
  return [
    ...pages.map((p) => ({ url: `${SITE}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...PRODUCTS.map((p) => ({ url: `${SITE}/produits/${p.slug}`, priority: 0.6 })),
    ...HAIR_PRODUCTS.map((p) => ({ url: `${SITE}/produits/cheveux/${p.slug}`, priority: 0.6 })),
    ...INGREDIENTS.map((i) => ({ url: `${SITE}/ingredients/${i.slug}`, priority: 0.5 })),
  ];
}
