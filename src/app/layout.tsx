import type { Metadata } from "next";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProfileProvider } from "@/components/ProfileProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://skinscope.vercel.app"),
  title: { default: "SkinScope : décodez votre skincare", template: "%s | SkinScope" },
  description: "Annuaire de soins, analyse des listes d'ingrédients (INCI), alternatives moins chères et routines calculées selon votre budget.",
  openGraph: { siteName: "SkinScope", locale: "fr_FR", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen antialiased">
        <ProfileProvider>
          <Header />
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
          <Footer />
        </ProfileProvider>
      </body>
    </html>
  );
}
