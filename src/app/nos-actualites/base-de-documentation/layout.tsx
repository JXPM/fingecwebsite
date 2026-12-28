import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/nos-actualites/base-de-documentation",
  "Actualités fiscales et sociales | FINGEC",
  "Les actualités fiscales, sociales et comptables utiles aux entreprises, sélectionnées par le cabinet FINGEC.",
);

export default function NosActualitesBaseDeDocumentationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
