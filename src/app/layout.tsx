import { ClientShell } from "@/components/layout/ClientShell";
import { Footer } from "@/components/layout/Footer";
import { SITE } from "@/lib/site";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | Conseil Stratégique & Finance`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "NEXA Performance Consulting — Conseil stratégique, finance, accompagnement opérationnel, intelligence économique et formation au Sénégal et en UEMOA.",
  keywords: [
    "conseil financier Sénégal",
    "consulting UEMOA",
    "contrôle de gestion",
    "formation Power BI",
    "levée de fonds",
    "intelligence économique",
  ],
  openGraph: {
    title: SITE.name,
    description: SITE.subtitle,
    locale: "fr_SN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">
        <ClientShell>{children}</ClientShell>
        <Footer />
      </body>
    </html>
  );
}
