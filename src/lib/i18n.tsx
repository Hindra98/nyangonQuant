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
  "about.lead": "NyangonQuant est une initiative indépendante de recherche quantitative et de développement technologique dédiée à l'analyse de la structure des marchés financiers, avec une première spécialisation dans l'écosystème des cryptomonnaies.\nNotre ambition est de développer des outils capables de transformer des données complexes en informations structurées, mesurables et exploitables, afin de mieux comprendre les dynamiques internes des marchés.\nNous ne nous limitons pas à observer les fluctuations des prix. Nous cherchons à comprendre ce qui se passe à l'intérieur du marché : sa force, sa participation, son évolution et ses changements structurels.",
  "about.origin": "Origine du projet", "about.originT": "NyangonQuant est né d'une interrogation fondamentale : comment comprendre réellement la santé et la dynamique d'un marché financier au-delà de l'évolution du prix du Bitcoin ?\nDans l'écosystème des cryptomonnaies, l'attention se concentre souvent sur les prix individuels, les tendances graphiques et les performances des principaux actifs.\nPourtant, ces informations ne racontent pas toujours toute l'histoire du marché.\nUn Bitcoin en hausse ne signifie pas nécessairement que l'ensemble du marché progresse. De même, une baisse du prix ne traduit pas systématiquement une détérioration généralisée de sa structure.\nC'est à partir de ce constat qu'est née l'idée de NyangonQuant : développer une approche quantitative permettant d'étudier le comportement collectif du marché et d'identifier ses dynamiques internes.\nLe projet a progressivement évolué vers le développement d'un moteur d'analyse propriétaire, d'indicateurs quantitatifs, d'une API et d'outils de visualisation destinés aux acteurs de l'écosystème financier.",
  "about.vision": "Vision", "about.visionT": "Notre vision est de devenir une référence technologique internationale dans l'analyse quantitative et la compréhension de la structure des marchés financiers.\nNous voulons contribuer à une nouvelle manière d'observer les marchés : moins centrée exclusivement sur les prix et davantage orientée vers la force interne, la participation collective et les transformations structurelles.\nÀ long terme, NyangonQuant ambitionne de construire une infrastructure analytique capable de servir différents acteurs :<li>Les investisseurs institutionnels.</li><li>Les fonds d'investissement et gestionnaires d'actifs.</li><li>Les traders et analystes quantitatifs.</li><li>Les entreprises spécialisées dans les technologies financières.</li><li>Les développeurs et fournisseurs de solutions financières.</li><li>Les médias et chercheurs spécialisés dans les marchés.</li>\nNotre ambition dépasse l'écosystème des cryptomonnaies. Nous souhaitons progressivement explorer d'autres classes d'actifs et contribuer au développement de nouvelles infrastructures d'intelligence financière.\nNous croyons que la compréhension de la structure des marchés est essentielle pour prendre des décisions éclairées et pour favoriser un écosystème financier plus transparent et plus robuste.",
  "about.mission": "Mission", "about.missionT": "Notre mission consiste à concevoir des technologies quantitatives permettant de mesurer, analyser et interpréter les dynamiques internes des marchés financiers.\nPour accomplir cette mission, NyangonQuant développe plusieurs axes technologiques :\nMesure de la force du marché\nLe Nyangon Global Index (NGI) évalue la force interne globale du marché à travers une lecture quantitative de son comportement.\nAnalyse de la participation collective\nLe Market Breadth mesure la proportion d'actifs qui participent positivement à la dynamique observée. Il permet de distinguer une progression généralisée d'un mouvement concentré sur quelques actifs.\nDétection des changements structurels\nLes indicateurs dNGI et dBreadth permettent d'observer l'évolution de la force du marché et de sa participation.\nMesure de l'expansion du marché\nLe Breadth Expansion Unit (BEU) permet de caractériser l'intensité des variations de participation du marché et d'identifier différentes phases d'expansion ou de contraction.\nIdentification des actifs\nNotre système de sélection Top 20 permet d'identifier et de classer les actifs répondant aux critères quantitatifs de notre moteur d'analyse.\nNotre objectif est de rendre ces informations accessibles à travers des tableaux de bord, des graphiques, des interfaces de programmation (API) et des outils d'analyse, afin de fournir aux acteurs du marché des informations fiables et exploitables pour leurs décisions d'investissement.",
  "about.approach": "Approche", "about.approachT": "L'approche de NyangonQuant repose sur une conviction : un marché financier doit être analysé comme un système collectif et dynamique, et non comme une simple succession de mouvements de prix.\nNotre méthodologie s'articule autour de cinq principes.<ol><h>1. Analyse quantitative</h><t>Nous exploitons des données de marché afin de construire des mesures objectives et reproductibles du comportement des actifs.</t></ol><ol><h>2. Lecture structurelle</h><t>Nous cherchons à comprendre les relations entre la force globale du marché, la participation des actifs et les changements de dynamique.</t></ol><ol><h>3. Approche multi-indicateurs</h><t>Nous combinons plusieurs dimensions analytiques afin de produire une lecture plus complète du marché plutôt que de dépendre d'un indicateur isolé.</t></ol><ol><h>4. Technologie et automatisation</h><t>Nous développons des systèmes automatisés de collecte, de traitement, d'analyse et de diffusion des données à travers notre moteur, notre API et nos outils numériques.</t></ol><ol><h>5. Transparence analytique</h><t>Nous privilégions des indicateurs interprétables, des données structurées et une présentation claire des résultats. Nos analyses visent à fournir un éclairage sur les conditions du marché, et non à garantir une performance financière.</t></ol>",
  "about.future": "Perspectives", "about.futureT": "NyangonQuant est conçu comme un projet technologique évolutif dont le développement s'inscrit dans une perspective internationale.\nNos prochaines ambitions s'articulent autour de plusieurs axes stratégiques.\nDéveloppement technologique\nContinuer à améliorer notre moteur quantitatif, renforcer la qualité des données et développer de nouveaux outils d'analyse de la structure des marchés.\nInfrastructure API\nConstruire une infrastructure API permettant aux développeurs, entreprises financières et institutions d'intégrer les indicateurs et données de NyangonQuant dans leurs propres applications.\nRecherche quantitative\nApprofondir les travaux sur la dynamique des marchés, les relations entre actifs, les changements de régimes et les propriétés statistiques des indicateurs développés.\nExpansion institutionnelle\nÉtablir des collaborations avec des fonds d'investissement, des sociétés fintech, des plateformes de données financières, des institutions et des acteurs de la recherche quantitative.\nExpansion internationale\nDévelopper progressivement NyangonQuant comme une infrastructure analytique internationale, avec une ambition d'évolution vers plusieurs classes d'actifs et marchés financiers.\nNotre objectif à long terme est de faire de NyangonQuant un acteur reconnu dans le développement des technologies d'analyse quantitative et de l'intelligence des marchés.\nNotre conviction\nLe prix montre ce que le marché fait. Sa structure aide à comprendre comment il le fait.\nChez NyangonQuant, nous pensons que comprendre les marchés nécessite d'aller au-delà des mouvements visibles pour étudier les forces qui les composent.\nC'est cette conviction qui guide notre recherche, notre développement technologique et notre ambition.\nNyangonQuant — Beyond Price. Understanding Market Structure.",
  "contact.title": "Contact | NyangonQuant", "contact.desc": "Contactez l'équipe NyangonQuant par e-mail, X, Telegram ou TikTok.",
  "contact.h1": "Contact", "contact.lead": "Une question sur NyangonQuant ? Écrivez-nous.", "contact.btn": "Contacter l'équipe", "contact.email": "E-mail professionnel", "contact.social": "Réseaux officiels",
  "dash.opps": "Meilleures opportunités", "dash.keys": "Indicateurs clés", "dash.btc": "BTC Change (24h)",
  "dash.chartTitle": "Évolution du NGI et du Bitcoin", "dash.chartNote": "Heures en UTC.",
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
  // "about.lead": "NyangonQuant aims to offer a new way of reading the crypto market, complementary to traditional price-based analysis.",
  // "about.origin": "Origin", "about.originT": "NyangonQuant started from a simple observation: price alone does not tell whether a move is broadly shared or fragile. Market structure had to be measured.",
  // "about.vision": "Vision", "about.visionT": "Make market structure readable for everyone: traders, analysts and institutions.",
  // "about.mission": "Mission", "about.missionT": "Publish reliable, understandable indicators of market strength and participation.",
  // "about.approach": "Approach", "about.approachT": "A quantitative analysis of the whole market rather than the price of a single asset.",
  // "about.future": "Outlook", "about.futureT": "Index history, charts, regime history, Top 20, then API access for professionals.",
  "about.lead": "NyangonQuant is an independent quantitative research and technology development initiative dedicated to analyzing the structure of financial markets, with an initial focus on the cryptocurrency ecosystem.\nOur ambition is to build tools that turn complex data into structured, measurable and actionable information, in order to better understand the internal dynamics of markets.\nWe do not limit ourselves to observing price fluctuations. We seek to understand what happens inside the market: its strength, its participation, its evolution and its structural changes.",

  "about.origin": "Project origin",
  "about.originT": "NyangonQuant was born from a fundamental question: how can we truly understand the health and dynamics of a financial market beyond the price of Bitcoin?\nIn the cryptocurrency ecosystem, attention often focuses on individual prices, chart trends and the performance of the main assets.\nYet this information does not always tell the whole story of the market.\nA rising Bitcoin does not necessarily mean that the entire market is advancing. Likewise, a price drop does not systematically reflect a widespread deterioration of its structure.\nThis observation gave rise to the idea behind NyangonQuant: developing a quantitative approach to study the collective behavior of the market and identify its internal dynamics.\nThe project has gradually evolved into the development of a proprietary analysis engine, quantitative indicators, an API and visualization tools for participants in the financial ecosystem.",

  "about.vision": "Vision",
  "about.visionT": "Our vision is to become an international technology reference in quantitative analysis and in the understanding of financial market structure.\nWe want to contribute to a new way of observing markets: less exclusively centered on prices and more focused on internal strength, collective participation and structural transformations.\nIn the long term, NyangonQuant aims to build an analytical infrastructure capable of serving various players:<li>Institutional investors.</li><li>Investment funds and asset managers.</li><li>Traders and quantitative analysts.</li><li>Companies specializing in financial technology.</li><li>Developers and providers of financial solutions.</li><li>Media and researchers specializing in markets.</li>\nOur ambition goes beyond the cryptocurrency ecosystem. We wish to gradually explore other asset classes and contribute to the development of new financial intelligence infrastructure.\nWe believe that understanding market structure is essential for making informed decisions and for fostering a more transparent and more robust financial ecosystem.",

  "about.mission": "Mission",
  "about.missionT": "Our mission is to design quantitative technologies that measure, analyze and interpret the internal dynamics of financial markets.\nTo accomplish this mission, NyangonQuant develops several technology pillars:\nMeasuring market strength\nThe Nyangon Global Index (NGI) assesses the overall internal strength of the market through a quantitative reading of its behavior.\nAnalyzing collective participation\nMarket Breadth measures the proportion of assets that participate positively in the observed dynamics. It makes it possible to distinguish a broad-based advance from a movement concentrated in a few assets.\nDetecting structural changes\nThe dNGI and dBreadth indicators make it possible to observe how market strength and participation evolve.\nMeasuring market expansion\nThe Breadth Expansion Unit (BEU) characterizes the intensity of changes in market participation and identifies different phases of expansion or contraction.\nIdentifying assets\nOur Top 20 selection system identifies and ranks the assets that meet the quantitative criteria of our analysis engine.\nOur goal is to make this information accessible through dashboards, charts, application programming interfaces (APIs) and analysis tools, so that market participants have reliable and actionable information for their investment decisions.",

  "about.approach": "Approach",
  "about.approachT": "NyangonQuant's approach rests on one conviction: a financial market must be analyzed as a collective and dynamic system, not as a mere succession of price movements.\nOur methodology is built around five principles.<ol><h>1. Quantitative analysis</h><t>We use market data to build objective and reproducible measures of asset behavior.</t></ol><ol><h>2. Structural reading</h><t>We seek to understand the relationships between overall market strength, asset participation and changes in dynamics.</t></ol><ol><h>3. Multi-indicator approach</h><t>We combine several analytical dimensions to produce a more complete reading of the market rather than relying on a single indicator.</t></ol><ol><h>4. Technology and automation</h><t>We develop automated systems for collecting, processing, analyzing and distributing data through our engine, our API and our digital tools.</t></ol><ol><h>5. Analytical transparency</h><t>We favor interpretable indicators, structured data and a clear presentation of results. Our analyses aim to shed light on market conditions, not to guarantee financial performance.</t></ol>",

  "about.future": "Outlook",
  "about.futureT": "NyangonQuant is designed as an evolving technology project whose development takes an international perspective.\nOur next ambitions are organized around several strategic areas.\nTechnology development\nContinue improving our quantitative engine, strengthen data quality and develop new tools for analyzing market structure.\nAPI infrastructure\nBuild an API infrastructure that allows developers, financial companies and institutions to integrate NyangonQuant's indicators and data into their own applications.\nQuantitative research\nDeepen our work on market dynamics, relationships between assets, regime changes and the statistical properties of the indicators we have developed.\nInstitutional expansion\nEstablish collaborations with investment funds, fintech companies, financial data platforms, institutions and quantitative research players.\nInternational expansion\nGradually develop NyangonQuant into an international analytical infrastructure, with the ambition of extending to several asset classes and financial markets.\nOur long-term goal is to make NyangonQuant a recognized player in the development of quantitative analysis technologies and market intelligence.\nOur conviction\nPrice shows what the market does. Its structure helps us understand how it does it.\nAt NyangonQuant, we believe that understanding markets requires going beyond visible movements to study the forces that compose them.\nThis conviction guides our research, our technology development and our ambition.\nNyangonQuant — Beyond Price. Understanding Market Structure.",

  "contact.title": "Contact | NyangonQuant", "contact.desc": "Contact the NyangonQuant team by e-mail, X, Telegram or TikTok.",
  "contact.h1": "Contact", "contact.lead": "A question about NyangonQuant? Write to us.", "contact.btn": "Contact the team", "contact.email": "Professional e-mail", "contact.social": "Official channels",
  "dash.opps": "Best opportunities", "dash.keys": "Key indicators", "dash.btc": "BTC Change (24h)",
  "dash.chartTitle": "NGI and Bitcoin over time", "dash.chartNote": "Times in UTC.",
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
