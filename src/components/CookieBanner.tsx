"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { choisir, fermerCookies, useChoixCarte, useCookiesOuvert } from "@/lib/consent";

const BOUTON =
  "flex-1 min-h-11 rounded-md border border-primary bg-white px-4 text-sm font-semibold text-primary hover:bg-primary/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function CookieBanner() {
  const choix = useChoixCarte();
  const ouvert = useCookiesOuvert();
  const cadre = useRef<HTMLElement>(null);

  useEffect(() => {
    // Ancien outil de cookies : son cookie ne sert plus.
    document.cookie = "tarteaucitron=; Max-Age=0; Path=/";
  }, []);

  useEffect(() => {
    if (ouvert) cadre.current?.focus();
  }, [ouvert]);

  if (choix === undefined || (choix !== null && !ouvert)) return null;

  return (
    <section
      ref={cadre}
      tabIndex={-1}
      aria-labelledby="titre-cookies"
      onKeyDown={(e) => {
        if (e.key === "Escape" && choix !== null) fermerCookies();
      }}
      className="fixed inset-x-3 bottom-3 z-[60] max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-xl border border-gray-200 bg-white p-5 shadow-2xl outline-none sm:right-auto sm:left-4 sm:bottom-4 sm:w-[420px]"
    >
      <div className="flex items-center gap-3">
        <Image src="/images/cookie-mascot.webp" alt="" width={44} height={44} className="h-11 w-11 shrink-0 object-contain" />
        <h2 id="titre-cookies" className="text-lg font-semibold text-primary">Vos choix sur les cookies</h2>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-gray-700">
        Pas de publicité ni de mesure d'audience ici. Seule la carte de la page Contact, fournie par Mapbox (États-Unis),
        a besoin de votre accord. Le site fonctionne aussi sans elle.
      </p>
      {choix && (
        <p className="mt-2 text-sm font-medium text-gray-900">
          Votre choix actuel : carte {choix === "oui" ? "acceptée" : "refusée"}.
        </p>
      )}
      <div className="mt-4 flex gap-3">
        <button type="button" className={BOUTON} onClick={() => choisir("non")}>Refuser</button>
        <button type="button" className={BOUTON} onClick={() => choisir("oui")}>Accepter</button>
      </div>
      <div className="mt-3 flex items-center justify-between gap-4 text-sm">
        <Link href="/politique-confidentialite" className="text-gray-600 underline hover:text-primary">
          En savoir plus
        </Link>
        {choix && (
          <button type="button" className="text-gray-600 underline hover:text-primary" onClick={fermerCookies}>
            Fermer
          </button>
        )}
      </div>
    </section>
  );
}
