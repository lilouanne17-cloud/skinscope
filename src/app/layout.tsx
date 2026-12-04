import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Header } from "@/components/Header";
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
          <footer className="mx-auto max-w-6xl px-4 pb-10 pt-6 text-xs text-stone-500">
            <p>
              SkinScope · Données de démonstration (marques fictives). Les analyses sont informatives et ne remplacent pas l&apos;avis d&apos;un
              dermatologue.
            </p>
            <nav className="mt-2 flex gap-4">
              <Link href="/confidentialite" className="py-2 underline-offset-2 hover:underline">Confidentialité</Link>
              <Link href="/tarifs" className="py-2 underline-offset-2 hover:underline">Abonnements</Link>
            </nav>
          </footer>
        </ProfileProvider>
      </body>
    </html>
  );
}
