import type { Metadata } from "next";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AccountProvider } from "@/components/AccountProvider";
import { ProfileProvider } from "@/components/ProfileProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.peaussibility.com"),
  title: { default: "Peaussibility : la skincare expliquée simplement", template: "%s | Peaussibility" },
  description: "La skincare expliquée simplement, du premier sérum à la routine experte. Ingrédients décodés, alternatives moins chères et routine adaptée à votre peau et à votre budget.",
  openGraph: { siteName: "Peaussibility", locale: "fr_FR", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen antialiased">
        <AccountProvider>
        <ProfileProvider>
          <Header />
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
          <Footer />
        </ProfileProvider>
        </AccountProvider>
      </body>
    </html>
  );
}
