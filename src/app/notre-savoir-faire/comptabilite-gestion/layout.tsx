import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/notre-savoir-faire/comptabilite-gestion",
  "Comptabilité et gestion | FINGEC",
  "Tenue de la comptabilité, bilans, comptes de résultat et tableaux de bord : FINGEC accompagne la gestion de votre entreprise.",
);

export default function NotreSavoirFaireComptabiliteGestionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
