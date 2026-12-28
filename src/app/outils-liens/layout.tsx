import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/outils-liens",
  "Outils et liens utiles | FINGEC",
  "Simulateurs et liens officiels utiles aux entreprises et aux particuliers, réunis par le cabinet FINGEC.",
);

export default function OutilsLiensLayout({ children }: { children: React.ReactNode }) {
  return children;
}
