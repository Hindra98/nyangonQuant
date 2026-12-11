# NyangonQuant Web

Site vitrine + tableau de bord public en lecture seule. React 19 · TypeScript · Vite · Tailwind CSS 4.

## Démarrer
```bash
npm install
npm run dev        # utilise public/mock/market.json (données de démo, développement uniquement)
npm run build      # génère dist/
```

## Connexion à l'API (clé X-API-Key)
Le navigateur n'appelle **jamais** l'API directement. Il appelle `/api/v1/<nom>` ; un relais serveur (`api/v1/[...path].ts`, fonction Vercel) ajoute l'en-tête `X-API-Key` puis interroge l'API NyangonQuant. La clé reste côté serveur (une variable `VITE_*` serait visible par tous les visiteurs).
1. Vercel > Settings > Environment Variables : `NYANGONQUANT_API_URL` (adresse de base de l'API) et `NYANGONQUANT_API_KEY`.
2. Endpoints utilisés (liste blanche, lecture seule) : `/v1/market`, `/v1/indicators`, `/v1/top20`, `/v1/history`. Les réponses sont mises en cache 30 s côté relais.
3. Si l'API change de format : adaptez uniquement `src/lib/market.ts` (types dans `src/lib/api-types.ts`).
4. Développement : par défaut `VITE_USE_MOCK=true` (données de démonstration dans `public/mock/v1`, bandeau « démo » affiché). Pour la vraie API : créez `.env.local` avec `VITE_USE_MOCK=false`, `NYANGONQUANT_API_URL` et `NYANGONQUANT_API_KEY` (le serveur de dev joue le rôle du relais).
5. Autre hébergeur que Vercel (VPS, Netlify) : recréez le relais (même logique) ou un proxy Nginx qui ajoute l'en-tête `X-API-Key`.

## Modifier le site
- Textes FR/EN : `src/lib/i18n.tsx` · Email et réseaux : `src/lib/site.ts`
- Pages : `src/pages` · Composants : `src/components`
- Domaine : remplacez `nyangonquant.com` dans `index.html`, `public/sitemap.xml`, `public/robots.txt`.

## Comportement en cas d'erreur
API indisponible : « Data temporarily unavailable », aucune valeur inventée. La dernière donnée valide peut rester affichée, clairement marquée comme non actualisée, avec sa date.

## Déploiement
Vercel ou Netlify : build `npm run build`, dossier `dist`. `vercel.json` gère la redirection SPA, le cache et les en-têtes de sécurité (HTTPS/HSTS, CSP).

## SEO : étape suivante recommandée
Le site est une SPA (Google exécute le JavaScript). Pour un SEO maximal, ajoutez du pré-rendu statique (`vite-react-ssg`) et une image `public/og-image.png` (1200×630).

## Dashboard : correspondance avec l'API
- Cartes NGI / Breadth / BTC / actifs : `/v1/market`. dNGI, dBreadth, BEU : `/v1/indicators`. Variation du BEU : calculée à partir des deux derniers points de `/v1/history` (l'API ne la fournit pas).
- Tableau : `/v1/top20` (colonnes I, Risk, U, V, T). La colonne **O/R** n'apparaît que si l'API fournit un champ `o_r`.
- Graphique : `/v1/history` (24 dernières heures ; Breadth ÷ 100 pour l'échelle 0–1). Répartition : `classification_counts` de `/v1/market`.
- Market State / Market Regime : affichés seulement si `/v1/market` les fournit (absents de l'API actuelle).
- Logos : champ non fourni par l'API ; pastille colorée par défaut. Couleurs : `src/lib/theme.ts`.
