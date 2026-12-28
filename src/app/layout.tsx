import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import { SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "FINGEC | Cabinet d'expertise comptable à Geispolsheim",
  description:
    "FINGEC, cabinet d'expertise comptable proposant des services de comptabilité, conseil juridique et gestion sociale pour accompagner votre entreprise.",
  alternates: { canonical: "./" }, // adresse de la page affichée, sans paramètres
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
    shortcut: "/favicon-16x16.png",
  },
};

// Fiche du cabinet lisible par Google (mêmes informations que le pied de page).
const cabinet = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "FINGEC",
  url: SITE_URL,
  image: `${SITE_URL}/images/Fingec-Logo-Final.svg`,
  telephone: "+33983000843",
  address: {
    "@type": "PostalAddress",
    streetAddress: "06 Rue Frédéric Chopin",
    postalCode: "67118",
    addressLocality: "Geispolsheim",
    addressCountry: "FR",
  },
  openingHours: "Mo-Fr 09:00-18:00",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${inter.className}`}
    >
      <head>
        <link rel="stylesheet" href="/tarteaucitron/css/tarteaucitron.css" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(cabinet) }} />
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}