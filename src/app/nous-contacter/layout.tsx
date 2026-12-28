import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/nous-contacter",
  "Nous contacter | FINGEC",
  "Contactez le cabinet d'expertise comptable FINGEC : 06 rue Frédéric Chopin, 67118 Geispolsheim, téléphone 09 83 00 08 43.",
);

export default function NousContacterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
