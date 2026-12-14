# git/github
rm -rf .git
git init
git branch -M main
git add .
git commit -m "first commit"
gh repo create fingecwebsite --public
git remote add origin https://github.com/JXPM/fingecwebsite.git
git push --set-upstream origin main


# 1. Initialisation d'un projet Node si ce n'est pas déjà fait
npm init -y

# 2. Installation des dépendances principales (depuis package.json)
npm install react react-dom next

# 3. TypeScript et types
npm install -D typescript @types/react @types/node

# 4. TailwindCSS + PostCSS + Autoprefixer
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 5. ESLint
npm install -D eslint eslint-config-next

# 6. Pour la configuration de Biome
npm install -D @biomejs/biome

# 7. Formulaires
npm install react-hook-form

# 8. chatbot ou une API AI
npm install openai

# 9. Autres dépendances de style ou UI
npm install @headlessui/react @heroicons/react

# 10. Supprime et recrée les fichiers de build
rm -rf .next out

# 11. Lancer le projet en dev
npm run dev


# Supprimer le fichier .env du suivi git
git rm --cached .env
rm '.env'

#create .gitignore
touch backend/.gitignore

#fichier Maj et push
git status
git add .
q
git commit -m "maj des fichiers"
git push origin main

# nouvelle branche
git checkout "backend"
git push origin "backend

git branch

git checkout main

# Fusionner la branche backend dans main
git checkout main
git merge backend --allow-unrelated-histories








  🔴 Critique — sécurité

  1. Identifiants Gmail en dur dans le code

  src/app/api/contact/route.ts:8-9 et src/app/api/application/route.ts:20-21 contiennent en clair :
  user: "christian.nkatta@gmail.com"
  pass: "xyfmwacskohdcshk"
  Pire : ce mot de passe d'application Gmail est commité dans l'historique git (commit 958eef1 "implementation et ajout des emails"). Tout
  le dépôt étant déployé via Vercel/Netlify, et Journal.sh:9 indiquant gh repo create fingecwebsite --public, ce secret est probablement
  public.
  
  Action immédiate : (1) révoquer le mot de passe d'application sur le compte Google, (2) déplacer vers process.env.SMTP_USER/SMTP_PASS
  comme c'est déjà fait pour newsletter/*, (3) nettoyer l'historique git (git filter-repo ou rotation acceptée + dépôt privé).

  2. Endpoint admin sans authentification

  src/app/admin/newsletters/page.tsx et POST /api/newsletter/campaign sont accessibles sans aucune auth. N'importe qui peut :
  - envoyer un mailing à toute la base d'abonnés (campaign/route.ts:29 — le commentaire dit "vous pouvez ajouter une authentification admin
   ici", jamais fait), 
  - injecter du HTML arbitraire dans les emails (phishing via votre domaine).
  
  Action : ajouter un middleware.ts (auth Basic ou NextAuth) sur /admin/** et /api/newsletter/campaign.

  3. Endpoint d'inscription newsletter ouvert et sans rate-limit

  POST /api/newsletter/subscribe — pas de CAPTCHA, pas de throttling, envoi d'email à chaque appel. Abus trivial → spam massif/bounces →
  blacklist du serveur SMTP.

  4. XSS potentiel

  Trois dangerouslySetInnerHTML :
  - src/components/chat/ChatbotWidget.tsx:336 — injecte directement la réponse OpenAI ; un prompt prompt-injection peut renvoyer du
  HTML/JS. Filtrer ou utiliser un parser markdown.
  - src/app/nos-actualites/base-de-documentation/[articleId]/page.tsx:40 — contenu maîtrisé (lib/articles.ts), risque faible mais à
  documenter.
  - Les emails (api/newsletter/campaign/route.ts:113) concatènent contenuHtml brut côté admin → cohérent avec l'absence d'auth, devient
  grave avec point 2.
  
  5. CV uploadés exposés publiquement

  src/app/api/application/route.ts:14 écrit les CV dans public/uploads/cv/. Tout fichier servi par Next.js sous /public est accessible 
  publiquement via son URL. Même si unlink tourne en finally, le fichier est on-disk pendant l'envoi SMTP — race possible, et surtout
  public/uploads/cv est traqué par git.
  Action : écrire dans os.tmpdir() (/tmp) au lieu de public/.

  6. Pas de validation des entrées API

  contact, application, chatbot n'utilisent pas Zod côté serveur (seulement côté client). Un attaquant peut envoyer n'importe quoi →
  l'email HTML est généré par concaténation (route.ts:36-42), permettant injection HTML/header (CRLF dans le subject).

  ---
  🟠 Haute priorité — qualité & cohérence
  
  7. Schéma DB incohérent avec le code

  - database/newsletter_schema.sql définit push_notifications mais api/newsletter/push-subscribe/route.ts:27 écrit dans
  newsletter_push_subscriptions (table absente du schéma).
  - La procédure stockée AjouterAbonne fait ON DUPLICATE KEY UPDATE qui ne renvoie pas le token existant → l'app suppose un nouveau token à
   chaque inscription.

  8. Route /api/newsletter/unsubscribe/[token] désactivée

  Fichier renommé .disabled mais référencé partout dans les emails (subscribe/route.ts:77, campaign/route.ts:107). Les liens de 
  désinscription sont cassés → infraction RGPD potentielle. Pire : le .disabled contient en commentaire des identifiants Hostinger
  (u962127152_root, hôte mysql.hostinger.fr).

  9. typescript.ignoreBuildErrors: true (next.config.js:30)

  Désactive la garde TS au build. Combiné avec noUnusedVariables: off côté Biome (biome.json:23), beaucoup d'erreurs glissent en prod.

  10. Fichiers de pollution au repo

  - tatus (28 octets, sortie tronquée de git status)
  - Journal.sh (un brouillon perso avec commandes destructives — rm -rf .git)
  - bun.lock ET package-lock.json (les deux lockfiles → build non-déterministe)
  - tailwind.config.js ET tailwind.config.ts
  - netlify.toml présent alors que package.json ne mentionne plus Netlify et next.config.js cible Vercel (en-tête commit 1791521).

  11. Dépendances obsolètes/dangereuses

  - next: ^16.2.2 avec eslint-config-next: ^16.2.2 mais @types/next: ^8.0.7 (paquet déprécié et désaligné de ~8 majeures).
  - mapbox-gl: ^2.15.0 + react-map-gl: ^7.1.0 — react-map-gl 7 attend mapbox-gl 3.
  - mysql2 côté serverless Vercel : mysql.createConnection par requête, jamais de pool → connexions qui s'accumulent.

  12. any partout aux frontières

  9 : any dans les routes API, types : any sur fields, subscriber, params: any[]. Avec ignoreBuildErrors, c'est l'inverse du contrat
  TypeScript.

  ---
  🟡 Moyenne priorité

  - api/rss/route.ts parse RSS via regex (lignes 106-145) — fragile vs un parser (rss-parser est même dans les deps mais non utilisé ici).
  Risque de mauvais découpage sur CDATA, namespaces.
  - Connexion DB non poolée dans les 4 routes newsletter → réécrire via mysql2/promise.createPool partagé en module-level.
  - page.tsx de 713 lignes (home) — découper en sections.
  - 23 console.log/error en code de prod → bruiter Vercel logs.
  - Pas de tests (zéro fichier *.test.ts, pas de jest/vitest).
  - scripts.lint lance tsc --noEmit mais le build, lui, ignore les erreurs : incohérence.
  - CSP, en-têtes sécurité absents (pas de headers() dans next.config.js).
  - removePort ailleurs et dev exposé sur 0.0.0.0 (package.json:6) : OK en dev local seulement, à vérifier que ce n'est pas le démarrage
  prod.

  ---
  🟢 Points positifs

  - Tarteaucitron correctement intégré pour le consentement RGPD (Mapbox en needConsent: true).
  - .gitignore couvre bien .env* (le secret du point 1 n'est pas dans un .env, il est en dur — donc le .gitignore ne le protégeait pas).
  - Validation Zod côté client sur les formulaires.
  - Structure App Router cohérente, alias @/* configuré proprement.
  - Fallback RSS robuste côté UX (BOSS + BOFiP).
  - Composants shadcn correctement isolés sous components/ui/.

  ---
  Recommandations — ordre d'attaque

  1. Aujourd'hui : révoquer le mot de passe Gmail + auditer l'historique git (git log --all -p | grep xyfmwacskohdcshk) → si dépôt public,
  considérer la fuite acquise.
  2. Cette semaine : auth sur /admin/* + /api/newsletter/campaign, réactiver unsubscribe, basculer les CV en /tmp, ajouter validation Zod
  serveur + rate-limit (@upstash/ratelimit ou middleware).
  3. Ce mois : aligner deps, retirer ignoreBuildErrors, supprimer fichiers de pollution, choisir un seul lockfile, mettre en place un pool
  MySQL, ajouter en-têtes CSP/HSTS.

  Veux-tu que je corrige les points critiques 1–6 dans l'ordre ?