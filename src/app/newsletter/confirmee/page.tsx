import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NewsletterConfirmee() {
  return (
    <section className="py-20">
      <div className="container-custom max-w-2xl mx-auto text-center">
        <h1 className="heading-primary mb-6">Votre inscription est confirmée</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Merci. Vous recevrez nos prochaines actualités par email.
        </p>
        <Button asChild>
          <Link href="/">Retour à l'accueil</Link>
        </Button>
      </div>
    </section>
  );
}
