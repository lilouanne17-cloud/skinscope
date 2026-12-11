import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ancienne page d'accueil, remplacée par /produits
  async redirects() {
    return [{ source: "/decouvrir", destination: "/produits", permanent: true }];
  },
};

export default nextConfig;
