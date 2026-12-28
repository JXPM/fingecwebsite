import { NextRequest, NextResponse } from 'next/server';
import { SITE_URL } from '@/lib/site';

// Inscription à la newsletter via Brevo, avec confirmation par email (double
// opt-in) : la personne n'est inscrite qu'après avoir cliqué dans l'email reçu.
// La liste, l'envoi des newsletters et la désinscription sont gérés par Brevo.
const BREVO_URL = process.env.BREVO_API_URL || 'https://api.brevo.com/v3';

const reponse = (status: number, success: boolean, message: string) =>
  NextResponse.json({ success, message }, { status });

const texte = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 100) : '');

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reponse(400, false, 'Email invalide');
  }

  const cle = process.env.BREVO_API_KEY;
  const liste = Number(process.env.BREVO_LIST_ID);
  const modele = Number(process.env.BREVO_DOI_TEMPLATE_ID);
  if (!cle || !liste || !modele) {
    console.error('Newsletter : BREVO_API_KEY, BREVO_LIST_ID ou BREVO_DOI_TEMPLATE_ID manquant');
    return reponse(503, false, "L'inscription est momentanément indisponible.");
  }

  const envoyer = (attributes?: Record<string, string>) =>
    fetch(`${BREVO_URL}/contacts/doubleOptinConfirmation`, {
      method: 'POST',
      headers: { 'api-key': cle, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        email,
        includeListIds: [liste],
        templateId: modele,
        redirectionUrl: `${SITE_URL}/newsletter/confirmee`,
        ...(attributes && { attributes }),
      }),
      signal: AbortSignal.timeout(10000),
    });

  try {
    const attributs = Object.fromEntries(
      Object.entries({ PRENOM: texte(body.prenom), NOM: texte(body.nom) }).filter(([, v]) => v),
    );
    const avecNom = Object.keys(attributs).length > 0;
    let res = await envoyer(avecNom ? attributs : undefined);
    // Brevo refuse un champ absent du compte : on garde au moins l'inscription.
    if (res.status === 400 && avecNom) res = await envoyer();
    if (res.ok) return reponse(200, true, 'Vérifiez votre boîte mail pour confirmer votre inscription.');
    console.error('Newsletter : Brevo a répondu', res.status, (await res.text()).slice(0, 300));
  } catch (error) {
    console.error('Newsletter : Brevo injoignable', error);
  }
  return reponse(502, false, "L'inscription n'a pas pu aboutir. Veuillez réessayer plus tard.");
}
