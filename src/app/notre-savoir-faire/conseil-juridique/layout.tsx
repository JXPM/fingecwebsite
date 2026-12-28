import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/notre-savoir-faire/conseil-juridique",
  "Conseil et assistance juridique | FINGEC",
  "FINGEC vous accompagne dans les démarches juridiques de votre entreprise, avec des conseils adaptés à votre situation.",
);

export default function NotreSavoirFaireConseilJuridiqueLayout({ children }: { children: React.ReactNode }) {
  return children;
}
