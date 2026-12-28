import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/outils-liens/bulletin-paie",
  "Simulateur de bulletin de paie | FINGEC",
  "Estimez un bulletin de paie en ligne avec le simulateur du cabinet FINGEC.",
);

export default function OutilsLiensBulletinPaieLayout({ children }: { children: React.ReactNode }) {
  return children;
}
