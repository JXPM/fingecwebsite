"use client";

import { ouvrirCookies } from "@/lib/consent";

// Rouvre le bandeau pour changer d'avis.
export default function CookieButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={ouvrirCookies}>
      Gérer mes cookies
    </button>
  );
}
