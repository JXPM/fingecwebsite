import CookieButton from "@/components/CookieButton";
import { Bloc, LegalPage } from "@/components/LegalPage";
import { CABINET } from "@/lib/cabinet";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/politique-confidentialite",
  "Politique de confidentialité et cookies | FINGEC",
  "Quelles données le site FINGEC utilise, pourquoi, combien de temps, et comment exercer vos droits ou gérer les cookies.",
);

export default function PolitiqueConfidentialite() {
  return (
    <LegalPage titre="Politique de confidentialité">
      <Bloc titre="Qui est responsable de vos données ?">
        <p>
          {CABINET.nom}, {CABINET.adresse}. Pour toute question sur vos données, écrivez à{" "}
          <a href={`mailto:${CABINET.email}`}>{CABINET.email}</a>.
        </p>
        <p>Cette page concerne uniquement le site fingec.fr, pas les missions confiées au cabinet par ses clients.</p>
      </Bloc>

      <Bloc titre="Quelles données, pourquoi et combien de temps ?">
        <ul>
          <li>
            <strong>Formulaire de contact</strong> : nom, email, téléphone, entreprise et message, pour répondre à votre
            demande. Base légale : démarches avant un contrat, à votre demande, ou intérêt légitime à vous répondre.
            Conservation : 3 ans au plus après notre dernier échange.
          </li>
          <li>
            <strong>Candidature</strong> : identité, coordonnées, expérience, message et CV, pour étudier votre
            candidature. Base légale : démarches avant un contrat, à votre demande. Conservation : 2 ans au plus après
            notre dernier échange, sauf si vous demandez leur suppression avant.
          </li>
          <li>
            <strong>Newsletter</strong> : email et, si vous les donnez, prénom et nom, pour vous envoyer nos actualités.
            Base légale : votre consentement, confirmé en cliquant dans un email. Conservation : jusqu'à votre
            désinscription, possible à tout moment avec le lien présent dans chaque newsletter.
          </li>
          <li>
            <strong>Journaux techniques</strong> : adresse IP, date et page demandée, pour la sécurité et le bon
            fonctionnement du site. Base légale : intérêt légitime. Les plus anciens sont effacés automatiquement au fur
            et à mesure.
          </li>
        </ul>
        <p>
          Les champs obligatoires sont nécessaires pour traiter votre demande. Aucune décision n'est prise
          automatiquement à partir de ces données et nous ne les vendons pas.
        </p>
        <p>
          La fenêtre d'aide du site répond avec des réponses préparées à l'avance : vos questions restent dans votre
          navigateur et ne nous sont pas envoyées.
        </p>
      </Bloc>

      <Bloc titre="Qui reçoit vos données ?">
        <p>Les personnes du cabinet chargées de votre demande, et nos prestataires techniques :</p>
        <ul>
          <li><strong>Hostinger</strong> : hébergement du site, sur un serveur situé en France.</li>
          <li><strong>Brevo</strong> (société française) : envoi des emails du site et de la newsletter.</li>
          <li><strong>Google</strong> : messagerie du cabinet.</li>
          <li><strong>Mapbox</strong> (États-Unis) : carte interactive, seulement si vous l'acceptez.</li>
        </ul>
        <p>
          Google et Mapbox peuvent traiter des données hors de l'Union européenne. Ces transferts doivent être encadrés
          par les garanties prévues par le RGPD, comme une décision d'adéquation ou des clauses contractuelles types.
        </p>
      </Bloc>

      <Bloc titre="Cookies et stockage dans votre navigateur">
        <p>Le site n'utilise ni cookie publicitaire, ni outil de mesure d'audience.</p>
        <ul>
          <li>
            <strong>tarteaucitron</strong> (nécessaire) : retient votre choix sur les cookies, 1 an au plus.
          </li>
          <li>
            <strong>newsletter_subscribed_base-documentation</strong> (nécessaire) : retient dans votre navigateur que
            vous avez demandé l'inscription à la newsletter, jusqu'à ce que vous effaciez ses données.
          </li>
          <li>
            <strong>Carte Mapbox</strong> (facultatif) : la carte de la page Contact n'est chargée qu'avec votre accord.
            Mapbox reçoit alors votre adresse IP et des informations techniques, et peut enregistrer des données dans
            votre navigateur.
          </li>
        </ul>
        <p>Refuser n'empêche pas d'utiliser le site. Vous pouvez changer d'avis à tout moment :</p>
        <CookieButton className="rounded-md bg-primary px-4 py-3 text-sm font-medium text-white hover:opacity-90 transition-opacity" />
      </Bloc>

      <Bloc titre="Vos droits">
        <p>
          Vous pouvez demander l'accès à vos données, leur correction, leur suppression, la limitation de leur
          utilisation ou leur portabilité, vous opposer à leur utilisation, retirer votre consentement et donner des
          consignes sur leur sort après votre décès.
        </p>
        <p>
          Écrivez à <a href={`mailto:${CABINET.email}`}>{CABINET.email}</a> ou par courrier au cabinet. Nous répondons
          dans un délai d'un mois, qui peut être prolongé si la demande est complexe. Vous pouvez aussi adresser une
          réclamation à la{" "}
          <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer">CNIL</a>.
        </p>
      </Bloc>
    </LegalPage>
  );
}
