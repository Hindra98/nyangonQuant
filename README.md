# NyangonQuant Web

Site vitrine + tableau de bord public en lecture seule. React 19 · TypeScript · Vite · Tailwind CSS 4.

## Démarrer
```bash
npm install
npm run dev        # utilise public/mock/market.json (données de démo, développement uniquement)
npm run build      # génère dist/
```

## Changer l'adresse de l'API
1. Copiez `.env.example` en `.env.production` et modifiez `VITE_API_URL` (+ `VITE_SITE_URL`).
2. Si les noms des champs JSON diffèrent, adaptez uniquement `normalize()` dans `src/lib/market.ts`.
3. Côté FastAPI : autorisez le domaine du site dans CORS (`allow_origins`) et ajoutez une limitation de débit.
4. Mettez à jour `connect-src` dans `vercel.json` (ou `_headers` sur Netlify) avec le domaine de l'API.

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

## Dashboard : format des données (voir `public/mock/market.json`)
- `assets[]` : `rank, symbol, name, o_r, i, risk, u, v, t, color` et `logo` optionnel (ex. `/logos/btc.svg`, à placer dans `public/logos/`). Sans `logo`, une pastille colorée avec l'initiale est affichée.
- `history[]` : `{ t (ISO UTC), ngi (0–1), breadth (en %) }`, trié ou non. Le graphique trace la Breadth ÷ 100.
- `distribution` : `qualified, watch_priority, watch_secondary, invalid_data` (nombres d'actifs).
- `btc_change` : variation BTC 24 h en %.
- Couleurs des graphiques : `src/lib/theme.ts`.
