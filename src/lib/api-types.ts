// Types des réponses de l'API NyangonQuant (endpoints utilisés par le site). Les dates arrivent en texte ISO.
export interface CacheInfo { cached: boolean; stale: boolean; age_seconds: number }

export interface ApiMarket {
  success: boolean; timestamp: string; cache?: CacheInfo;
  market: {
    ngi: number; market_breadth: number; btc_change_percent: number; assets_count: number;
    classification_counts: { qualified_5_of_5: number; watch_priority_4_of_5: number; watch_secondary_3_of_5: number; invalid_data: number };
    market_state?: string; market_regime?: string; // non fournis aujourd'hui : lus s'ils apparaissent
  };
}
export interface ApiIndicators {
  success: boolean; timestamp: string;
  indicators: { ngi: number; market_breadth: number; btc_price: number; btc_change_percent: number; dngi: number; dbreadth: number; beu: number };
}
export interface ApiRanking {
  symbol: string; image_url: string; name: string; price: number; I: number; U: number; V: number; T: number; risk: number; exposure: number;
  market_cap: number; volume: number; kraken_symbol: string; classification: string; o_r?: number; asset_index: number;uncertainty: number;volatility: number;trend: number;
}
export interface ApiTop20 { success: boolean; timestamp: string; count: number; ranking: ApiRanking[]; cache?: CacheInfo }
export interface ApiHistoryItem {
  timestamp: string; ngi: number; market_breadth: number; btc_price: number; btc_change_percent: number;
  dngi: number | null; dbreadth: number | null; beu: number | null;
}
export interface ApiHistory { success: boolean; count: number; total_observations: number; history: ApiHistoryItem[] }
