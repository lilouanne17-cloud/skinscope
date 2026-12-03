import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { ProfileProvider } from "@/components/ProfileProvider";

export const metadata: Metadata = {
  title: "SkinScope — décodez votre skincare",
  description: "Annuaire de produits skincare, analyse de composition INCI, alternatives moins chères et routines adaptées à votre budget.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen antialiased">
        <ProfileProvider>
          <Header />
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
          <footer className="mx-auto max-w-6xl px-4 pb-10 pt-6 text-xs text-stone-500">
            SkinScope · Données de démonstration (marques fictives). Les analyses sont informatives et ne remplacent pas l&apos;avis d&apos;un
            dermatologue.
          </footer>
        </ProfileProvider>
      </body>
    </html>
  );
}
