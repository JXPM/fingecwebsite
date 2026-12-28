import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/nous-rejoindre",
  "Nous rejoindre | FINGEC",
  "Envoyez votre candidature au cabinet d'expertise comptable FINGEC, à Geispolsheim près de Strasbourg.",
);

export default function NousRejoindreLayout({ children }: { children: React.ReactNode }) {
  return children;
}
