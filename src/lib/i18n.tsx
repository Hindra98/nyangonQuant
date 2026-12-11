import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const fr = {
  "nav.home": "Accueil", "nav.dashboard": "Market Dashboard", "nav.tech": "Technology", "nav.about": "About Us", "nav.contact": "Contact",
  "nav.menu": "Menu", "foot.note": "Site d'information en lecture seule. Aucune donnée ne constitue un conseil en investissement.",
  "home.title": "NyangonQuant – Beyond Price. Into Market Structure.",
  "home.desc": "NyangonQuant analyse la force globale (NGI), la participation (Market Breadth) et l'évolution structurelle (BEU) du marché des cryptomonnaies.",
  "home.h1": "Beyond Price. Into Market Structure.",
  "home.lead": "Une technologie d'intelligence du marché conçue pour analyser la force globale et la participation du marché des cryptomonnaies.",
  "home.cta": "Explore Market Dashboard", "home.snapshot": "Lecture en direct",
  "home.p1t": "Force globale", "home.p1d": "Le NGI résume la force d'ensemble du marché en une seule valeur.",
  "home.p2t": "Participation", "home.p2d": "Le Market Breadth indique combien d'actifs participent réellement au mouvement.",
  "home.p3t": "Évolution structurelle", "home.p3d": "Le BEU révèle quand la participation s'élargit ou se resserre.",
  "dash.title": "Market Dashboard – NGI, Market Breadth, BEU en direct | NyangonQuant",
  "dash.desc": "Consultez en lecture seule la valeur actuelle du NGI, du Market Breadth, du BEU, l'état et le régime du marché crypto.",
  "dash.h1": "Market Dashboard", "dash.lead": "Les valeurs calculées par le moteur NyangonQuant, actualisées automatiquement.",
  "dash.refresh": "Actualiser", "dash.ngi": "NGI – Nyangon Global Index", "dash.breadth": "Market Breadth", "dash.beu": "BEU – Breadth Expansion Unit",
  "dash.state": "Market State", "dash.regime": "Market Regime", "dash.info": "Market Information",
  "dash.assets": "Actifs analysés", "dash.top20": "Actifs dans le Top 20", "dash.updated": "Dernière mise à jour", "dash.api": "Disponibilité de l'API",
  "dash.d": "Variation", "dash.level": "Niveau de participation", "dash.interp": "Interprétation",
  "dash.interp.up": "La participation s'élargit.", "dash.interp.flat": "La participation est stable.", "dash.interp.down": "La participation se resserre.",
  "dash.online": "En ligne", "dash.stale": "Données non actualisées", "dash.offline": "Indisponible", "dash.loading": "Chargement…",
  "dash.unavailable": "Data temporarily unavailable",
  "dash.staleMsg": "L'API ne répond pas. Les dernières données valides sont affichées et ne sont plus actualisées. Dernière donnée :",
  "dash.noData": "Aucune donnée disponible pour le moment. Aucune valeur n'est affichée tant que l'API ne répond pas.",
  "tech.title": "Technology – NGI, Market Breadth et BEU expliqués | NyangonQuant",
  "tech.desc": "Comprenez le fonctionnement général de NyangonQuant : NGI, Market Breadth et BEU, sans formules exposées.",
  "tech.h1": "La technologie", "tech.lead": "Trois composantes complémentaires pour lire la structure du marché, sans exposer les formules, les coefficients ni le code propriétaire.",
  "tech.ngi": "Mesure la force globale du marché des cryptomonnaies. Une valeur élevée traduit un marché globalement fort.",
  "tech.breadth": "Mesure la participation des différents actifs dans le marché : un mouvement porté par beaucoup d'actifs est plus solide qu'un mouvement porté par quelques-uns.",
  "tech.beu": "Permet d'observer les changements de participation et l'évolution structurelle du marché dans le temps.",
  "tech.flow": "Le moteur calcule, l'API transmet, le site affiche.", "tech.engine": "Moteur NyangonQuant", "tech.api": "API", "tech.site": "Ce site",
  "about.title": "About Us – Vision et mission | NyangonQuant", "about.desc": "L'origine, la vision et la mission de NyangonQuant : une lecture du marché crypto complémentaire à l'analyse des prix.",
  "about.h1": "À propos de NyangonQuant",
  "about.lead": "NyangonQuant ambitionne de proposer une nouvelle approche de lecture du marché des cryptomonnaies, complémentaire à l'analyse traditionnelle basée sur les prix.",
  "about.origin": "Origine du projet", "about.originT": "NyangonQuant est né d'un constat : le prix seul ne dit pas si un mouvement est largement partagé ou fragile. Il fallait mesurer la structure du marché.",
  "about.vision": "Vision", "about.visionT": "Rendre la structure du marché lisible par tous : traders, analystes et institutions.",
  "about.mission": "Mission", "about.missionT": "Publier des indicateurs fiables et compréhensibles sur la force et la participation du marché.",
  "about.approach": "Approche", "about.approachT": "Une analyse quantitative de l'ensemble du marché plutôt que du prix d'un seul actif.",
  "about.future": "Perspectives", "about.futureT": "Historique des indices, graphiques, historique des régimes, Top 20, puis accès API pour les professionnels.",
  "contact.title": "Contact | NyangonQuant", "contact.desc": "Contactez l'équipe NyangonQuant par e-mail, X, Telegram ou TikTok.",
  "contact.h1": "Contact", "contact.lead": "Une question sur NyangonQuant ? Écrivez-nous.", "contact.btn": "Contacter l'équipe", "contact.email": "E-mail professionnel", "contact.social": "Réseaux officiels",
  "dash.opps": "Meilleures opportunités", "dash.keys": "Indicateurs clés", "dash.btc": "BTC Change (24h)",
  "dash.chartTitle": "Évolution du NGI et de la Market Breadth", "dash.chartNote": "Market Breadth ramenée à l'échelle 0–1 (% ÷ 100). Heures en UTC.",
  "dash.distTitle": "Répartition des actifs", "dash.assetsUnit": "actifs", "dash.noChart": "Pas assez de données pour tracer le graphique.",
  "tbl.rank": "#", "tbl.symbol": "Symbole", "tbl.name": "Nom", "nav.close": "Fermer le menu", "dash.demo": "Données de démonstration (mode développement) : ces valeurs ne sont pas réelles.", "dash.cacheStale": "Les données de l'API sont en cache et plus à jour. Âge :", "dash.sec": "s",
} as const;

type Key = keyof typeof fr;
const en: Record<Key, string> = {
  "nav.home": "Home", "nav.dashboard": "Market Dashboard", "nav.tech": "Technology", "nav.about": "About Us", "nav.contact": "Contact",
  "nav.menu": "Menu", "foot.note": "Read-only information website. Nothing here constitutes investment advice.",
  "home.title": "NyangonQuant – Beyond Price. Into Market Structure.",
  "home.desc": "NyangonQuant analyses the overall strength (NGI), participation (Market Breadth) and structural evolution (BEU) of the crypto market.",
  "home.h1": "Beyond Price. Into Market Structure.",
  "home.lead": "A market intelligence technology built to analyse the overall strength and participation of the cryptocurrency market.",
  "home.cta": "Explore Market Dashboard", "home.snapshot": "Live reading",
  "home.p1t": "Overall strength", "home.p1d": "The NGI sums up the market's overall strength in a single value.",
  "home.p2t": "Participation", "home.p2d": "Market Breadth shows how many assets truly take part in the move.",
  "home.p3t": "Structural change", "home.p3d": "The BEU reveals when participation widens or narrows.",
  "dash.title": "Market Dashboard – Live NGI, Market Breadth, BEU | NyangonQuant",
  "dash.desc": "Read-only view of the current NGI, Market Breadth, BEU, market state and regime of the crypto market.",
  "dash.h1": "Market Dashboard", "dash.lead": "Values computed by the NyangonQuant engine, refreshed automatically.",
  "dash.refresh": "Refresh", "dash.ngi": "NGI – Nyangon Global Index", "dash.breadth": "Market Breadth", "dash.beu": "BEU – Breadth Expansion Unit",
  "dash.state": "Market State", "dash.regime": "Market Regime", "dash.info": "Market Information",
  "dash.assets": "Assets analysed", "dash.top20": "Assets in the Top 20", "dash.updated": "Last update", "dash.api": "API availability",
  "dash.d": "Change", "dash.level": "Participation level", "dash.interp": "Interpretation",
  "dash.interp.up": "Participation is widening.", "dash.interp.flat": "Participation is stable.", "dash.interp.down": "Participation is narrowing.",
  "dash.online": "Online", "dash.stale": "Data not refreshed", "dash.offline": "Unavailable", "dash.loading": "Loading…",
  "dash.unavailable": "Data temporarily unavailable",
  "dash.staleMsg": "The API is not responding. The last valid data is shown and is no longer refreshed. Last data point:",
  "dash.noData": "No data available right now. No value is shown while the API is down.",
  "tech.title": "Technology – NGI, Market Breadth and BEU explained | NyangonQuant",
  "tech.desc": "Understand how NyangonQuant works: NGI, Market Breadth and BEU, with no formulas exposed.",
  "tech.h1": "The technology", "tech.lead": "Three complementary components to read market structure, without exposing formulas, coefficients or proprietary code.",
  "tech.ngi": "Measures the overall strength of the crypto market. A high value reflects a broadly strong market.",
  "tech.breadth": "Measures how many assets take part in the market: a move carried by many assets is more solid than one carried by a few.",
  "tech.beu": "Lets you observe changes in participation and the structural evolution of the market over time.",
  "tech.flow": "The engine computes, the API transmits, the site displays.", "tech.engine": "NyangonQuant engine", "tech.api": "API", "tech.site": "This site",
  "about.title": "About Us – Vision and mission | NyangonQuant", "about.desc": "The origin, vision and mission of NyangonQuant: a reading of the crypto market that complements price analysis.",
  "about.h1": "About NyangonQuant",
  "about.lead": "NyangonQuant aims to offer a new way of reading the crypto market, complementary to traditional price-based analysis.",
  "about.origin": "Origin", "about.originT": "NyangonQuant started from a simple observation: price alone does not tell whether a move is broadly shared or fragile. Market structure had to be measured.",
  "about.vision": "Vision", "about.visionT": "Make market structure readable for everyone: traders, analysts and institutions.",
  "about.mission": "Mission", "about.missionT": "Publish reliable, understandable indicators of market strength and participation.",
  "about.approach": "Approach", "about.approachT": "A quantitative analysis of the whole market rather than the price of a single asset.",
  "about.future": "Outlook", "about.futureT": "Index history, charts, regime history, Top 20, then API access for professionals.",
  "contact.title": "Contact | NyangonQuant", "contact.desc": "Contact the NyangonQuant team by e-mail, X, Telegram or TikTok.",
  "contact.h1": "Contact", "contact.lead": "A question about NyangonQuant? Write to us.", "contact.btn": "Contact the team", "contact.email": "Professional e-mail", "contact.social": "Official channels",
  "dash.opps": "Best opportunities", "dash.keys": "Key indicators", "dash.btc": "BTC Change (24h)",
  "dash.chartTitle": "NGI and Market Breadth over time", "dash.chartNote": "Market Breadth scaled to 0–1 (% ÷ 100). Times in UTC.",
  "dash.distTitle": "Asset distribution", "dash.assetsUnit": "assets", "dash.noChart": "Not enough data to draw the chart.",
  "tbl.rank": "#", "tbl.symbol": "Symbol", "tbl.name": "Name", "nav.close": "Close menu", "dash.demo": "Demo data (development mode): these values are not real.", "dash.cacheStale": "API data is cached and no longer fresh. Age:", "dash.sec": "s",
};

export type Lang = "fr" | "en";
const dict = { fr, en } as const;
interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }
const I18n = createContext<Ctx | null>(null);

const initial = (): Lang => {
  try { const s = localStorage.getItem("nq:lang"); if (s === "fr" || s === "en") return s; } catch { /* ignore */ }
  return navigator.language?.toLowerCase().startsWith("en") ? "en" : "fr";
};

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);
  const setLang = useCallback((l: Lang) => { setLangState(l); try { localStorage.setItem("nq:lang", l); } catch { /* ignore */ } }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const value = useMemo<Ctx>(() => ({ lang, setLang, t: (k) => dict[lang][k] }), [lang, setLang]);
  return <I18n.Provider value={value}>{children}</I18n.Provider>;
}
export const useI18n = () => { const c = useContext(I18n); if (!c) throw new Error("I18nProvider missing"); return c; };
