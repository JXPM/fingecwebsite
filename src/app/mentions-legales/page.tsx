import Link from "next/link";
import { Bloc, LegalPage } from "@/components/LegalPage";
import { CABINET } from "@/lib/cabinet";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/mentions-legales",
  "Mentions légales | FINGEC",
  "Éditeur, hébergeur et informations légales du site du cabinet d'expertise comptable FINGEC à Geispolsheim.",
);

export default function MentionsLegales() {
  const lignes = [
    ["Dénomination", CABINET.nom],
    ["Forme juridique", CABINET.forme],
    ["Capital social", CABINET.capital],
    ["Siège social", CABINET.adresse],
    ["Immatriculation", CABINET.rcs],
    ["SIRET du siège", CABINET.siret],
    ["TVA intracommunautaire", CABINET.tva],
    ["Téléphone", CABINET.telephone],
    ["Email", CABINET.email],
    ["Directeur de la publication", CABINET.dirigeant],
  ].filter(([, valeur]) => valeur);

  return (
    <LegalPage titre="Mentions légales">
      <Bloc titre="Éditeur du site">
        <dl className="space-y-3">
          {lignes.map(([nom, valeur]) => (
            <div key={nom} className="sm:grid sm:grid-cols-[220px_1fr] sm:gap-4">
              <dt className="font-medium text-foreground">{nom}</dt>
              <dd>{valeur}</dd>
            </div>
          ))}
        </dl>
      </Bloc>

      <Bloc titre="Profession réglementée">
        <p>
          FINGEC exerce l'activité d'expertise comptable. Le titre d'expert-comptable est délivré en France et la
          profession est placée sous le contrôle de l'Ordre des experts-comptables.
        </p>
        <p>
          Elle est régie notamment par l'ordonnance n° 45-2138 du 19 septembre 1945 et par le décret n° 2012-432 du
          30 mars 2012, qui contient le code de déontologie. Ces textes sont consultables sur{" "}
          <a href="https://www.legifrance.gouv.fr" target="_blank" rel="noopener noreferrer">legifrance.gouv.fr</a>.
        </p>
        {CABINET.assurance && <p>Assurance de responsabilité civile professionnelle : {CABINET.assurance}</p>}
      </Bloc>

      <Bloc titre="Hébergeur">
        <p>
          Hostinger International Ltd, 61 Lordou Vironos Street, 6023 Larnaca, Chypre. Site :{" "}
          <a href="https://www.hostinger.com/fr" target="_blank" rel="noopener noreferrer">hostinger.com</a>.
        </p>
      </Bloc>

      <Bloc titre="Propriété intellectuelle">
        <p>
          Les textes, le logo et la présentation du site sont protégés. Leur reproduction, en dehors des cas prévus par
          la loi, demande l'accord écrit du cabinet. Les contenus de tiers restent la propriété de leurs auteurs.
        </p>
      </Bloc>

      <Bloc titre="Données personnelles et cookies">
        <p>
          Tout est expliqué dans notre <Link href="/politique-confidentialite">politique de confidentialité</Link>.
        </p>
      </Bloc>
    </LegalPage>
  );
}
