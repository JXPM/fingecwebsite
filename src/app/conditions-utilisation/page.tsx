import Link from "next/link";
import { Bloc, LegalPage } from "@/components/LegalPage";
import { CABINET } from "@/lib/cabinet";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/conditions-utilisation",
  "Conditions d'utilisation | FINGEC",
  "Règles d'utilisation du site du cabinet d'expertise comptable FINGEC.",
);

export default function ConditionsUtilisation() {
  return (
    <LegalPage titre="Conditions d'utilisation">
      <Bloc titre="À quoi sert ce site ?">
        <p>
          Le site fingec.fr présente le cabinet, publie des actualités et permet de nous contacter, de postuler ou de
          s'inscrire à la newsletter. Son accès est gratuit.
        </p>
      </Bloc>
      <Bloc titre="Des informations générales">
        <p>
          Les articles, outils et réponses de la fenêtre d'aide sont donnés à titre d'information. Ils ne remplacent pas
          un conseil adapté à votre situation. Les règles fiscales, sociales et juridiques changent : contactez le
          cabinet avant de prendre une décision.
        </p>
        <p>
          Utiliser le site ou envoyer un formulaire ne crée pas de mission. Toute mission fait l'objet d'une lettre de
          mission signée avec le cabinet.
        </p>
      </Bloc>
      <Bloc titre="Bon usage du site">
        <p>
          Merci de fournir des informations exactes, de ne pas envoyer de contenu illicite et de ne pas perturber le
          fonctionnement du site. Évitez d'envoyer des documents confidentiels par le formulaire de contact.
        </p>
      </Bloc>
      <Bloc titre="Disponibilité et liens externes">
        <p>
          Nous faisons de notre mieux pour garder le site accessible et à jour, sans pouvoir le garantir en permanence.
          Le site contient des liens vers d'autres sites, dont le contenu dépend de leurs éditeurs.
        </p>
      </Bloc>
      <Bloc titre="Droit applicable et contact">
        <p>
          Ces conditions sont soumises au droit français. Une question ? Écrivez à{" "}
          <a href={`mailto:${CABINET.email}`}>{CABINET.email}</a>. Voir aussi les{" "}
          <Link href="/mentions-legales">mentions légales</Link> et la{" "}
          <Link href="/politique-confidentialite">politique de confidentialité</Link>.
        </p>
      </Bloc>
    </LegalPage>
  );
}
