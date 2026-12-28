import type { Metadata } from "next";

export const SITE_URL = "https://fingec.fr";

// Titre, description et adresse officielle d'une page.
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "FINGEC", locale: "fr_FR", type: "website" },
  };
}
