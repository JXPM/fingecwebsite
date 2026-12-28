import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/notre-savoir-faire/social",
  "Paie et gestion sociale | FINGEC",
  "Bulletins de paie, déclarations sociales, contrats de travail et conseil en ressources humaines avec le cabinet FINGEC.",
);

export default function NotreSavoirFaireSocialLayout({ children }: { children: React.ReactNode }) {
  return children;
}
