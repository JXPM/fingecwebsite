import type { ReactNode } from "react";
import { MAJ_LEGALE } from "@/lib/cabinet";

export function LegalPage({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section className="section-padding">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 break-words">
        <h1 className="heading-primary mb-3">{titre}</h1>
        <p className="text-sm text-muted-foreground mb-10">Dernière mise à jour : {MAJ_LEGALE}</p>
        <div className="space-y-10">{children}</div>
      </div>
    </section>
  );
}

export function Bloc({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl md:text-2xl font-semibold text-secondary mb-3">{titre}</h2>
      <div className="space-y-3 leading-relaxed text-muted-foreground [&_a]:text-primary [&_a]:underline [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}
