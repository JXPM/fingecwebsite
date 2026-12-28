"use client";

import type { ReactNode } from "react";

// Rouvre le panneau de choix des cookies (Tarteaucitron).
export default function CookieButton({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.tarteaucitron?.userInterface?.openPanel?.()}
    >
      {children ?? "Gérer mes cookies"}
    </button>
  );
}
