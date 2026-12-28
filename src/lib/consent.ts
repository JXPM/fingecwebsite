"use client";

import { useSyncExternalStore } from "react";

// Choix du visiteur pour la carte Mapbox, seul service facultatif du site.
export type Choix = "oui" | "non" | null;

const NOM = "fingec_cookies";
const SIX_MOIS = 60 * 60 * 24 * 182;
const EVENEMENT = "fingec-cookies";
let ouvert = false;

const prevenir = () => window.dispatchEvent(new Event(EVENEMENT));

function lire(): Choix {
  const valeur = document.cookie.match(/(?:^|; )fingec_cookies=carte-(oui|non)/)?.[1];
  return (valeur as Choix) ?? null;
}

export function choisir(choix: "oui" | "non") {
  const securise = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${NOM}=carte-${choix}; Max-Age=${SIX_MOIS}; Path=/; SameSite=Lax${securise}`;
  if (choix === "non") {
    // Efface ce que la carte a pu enregistrer dans le navigateur.
    for (const cle of Object.keys(localStorage)) {
      if (cle.startsWith("mapbox.")) localStorage.removeItem(cle);
    }
  }
  ouvert = false;
  prevenir();
}

export function ouvrirCookies() {
  ouvert = true;
  prevenir();
}

export function fermerCookies() {
  ouvert = false;
  prevenir();
}

function suivre(rappel: () => void) {
  window.addEventListener(EVENEMENT, rappel);
  return () => window.removeEventListener(EVENEMENT, rappel);
}

// undefined tant que la page n'est pas chargée dans le navigateur.
export const useChoixCarte = () => useSyncExternalStore<Choix | undefined>(suivre, lire, () => undefined);
export const useCookiesOuvert = () => useSyncExternalStore(suivre, () => ouvert, () => false);
