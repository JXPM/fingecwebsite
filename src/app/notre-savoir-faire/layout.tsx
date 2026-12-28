import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/notre-savoir-faire",
  "Notre savoir-faire : comptabilité, juridique, social | FINGEC",
  "Comptabilité et gestion, conseil juridique, paie et social : découvrez les services du cabinet d'expertise comptable FINGEC à Geispolsheim.",
);

export default function NotreSavoirFaireLayout({ children }: { children: React.ReactNode }) {
  return children;
}
