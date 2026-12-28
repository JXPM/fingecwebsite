import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const PAGES = [
  "/",
  "/notre-savoir-faire",
  "/notre-savoir-faire/comptabilite-gestion",
  "/notre-savoir-faire/conseil-juridique",
  "/notre-savoir-faire/social",
  "/nos-actualites/base-de-documentation",
  "/nous-rejoindre",
  "/nous-contacter",
  "/outils-liens",
  "/outils-liens/bulletin-paie",
  "/mentions-legales",
  "/politique-confidentialite",
  "/conditions-utilisation",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `${SITE_URL}${path}` }));
}
