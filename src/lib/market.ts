import { API } from "./site";

export interface Asset {
  rank: number; symbol: string; name: string;
  or: number | null; i: number | null; risk: number | null; u: number | null; v: number | null; t: number | null;
  color: string | null; logo: string | null;
}
export interface HistoryPoint { t: string; ngi: number; breadth: number }
export interface Distribution { qualified: number; watchPriority: number; watchSecondary: number; invalidData: number }

export interface MarketData {
  ngi: number;
  marketBreadth: number;
  dNgi: number | null;
  dBreadth: number | null;
  beu: number | null;
  dBeu: number | null;
  marketState: string | null;
  marketRegime: string | null;
  participationLevel: string | null;
  beuInterpretation: string | null;
  assetsAnalyzed: number | null;
  top20Count: number | null;
  lastUpdated: string | null;
  btcChange: number | null;
  assets: Asset[];
  distribution: Distribution | null;
  history: HistoryPoint[];
}

type Raw = Record<string, unknown>;

const num = (v: unknown): number | null => {
  const n = typeof v === "string" ? Number(v) : v;
  return typeof n === "number" && Number.isFinite(n) ? n : null;
};
const str = (v: unknown): string | null => (typeof v === "string" && v.trim() ? v.trim() : null);
const pick = (r: Raw, ...keys: string[]) => keys.map((k) => r[k]).find((v) => v !== undefined && v !== null);
const rec = (v: unknown): Raw => (v && typeof v === "object" ? (v as Raw) : {});

const toAssets = (v: unknown): Asset[] =>
  Array.isArray(v)
    ? v.flatMap((x, idx) => {
        const r = rec(x); const symbol = str(r.symbol);
        if (!symbol) return [];
        return [{ rank: num(r.rank) ?? idx + 1, symbol: symbol.toUpperCase(), name: str(r.name) ?? symbol,
          or: num(pick(r, "o_r", "or", "OR")), i: num(r.i), risk: num(r.risk), u: num(r.u), v: num(r.v), t: num(r.t),
          color: str(r.color), logo: str(r.logo) }];
      })
    : [];

const toHistory = (v: unknown): HistoryPoint[] =>
  Array.isArray(v)
    ? v.flatMap((x) => {
        const r = rec(x); const t = str(pick(r, "t", "time", "timestamp"));
        const ngi = num(r.ngi), breadth = num(pick(r, "breadth", "market_breadth"));
        return t && ngi !== null && breadth !== null && !Number.isNaN(Date.parse(t)) ? [{ t, ngi, breadth }] : [];
      }).sort((a, b) => Date.parse(a.t) - Date.parse(b.t))
    : [];

const toDistribution = (v: unknown): Distribution | null => {
  const r = rec(v);
  const q = num(r.qualified), wp = num(r.watch_priority), ws = num(r.watch_secondary), inv = num(r.invalid_data);
  return q === null || wp === null || ws === null || inv === null ? null : { qualified: q, watchPriority: wp, watchSecondary: ws, invalidData: inv };
};

/** Adaptez UNIQUEMENT cette fonction si les noms de champs de l'API changent. */
export function normalize(raw: Raw): MarketData {
  const ngi = num(pick(raw, "ngi", "NGI"));
  const marketBreadth = num(pick(raw, "market_breadth", "marketBreadth", "breadth"));
  if (ngi === null || marketBreadth === null) throw new Error("Invalid API payload");
  return {
    ngi, marketBreadth,
    dNgi: num(pick(raw, "dngi", "dNGI", "d_ngi")),
    dBreadth: num(pick(raw, "dbreadth", "dBreadth", "d_breadth")),
    beu: num(pick(raw, "beu", "BEU")),
    dBeu: num(pick(raw, "dbeu", "dBEU", "d_beu")),
    marketState: str(pick(raw, "market_state", "marketState")),
    marketRegime: str(pick(raw, "market_regime", "marketRegime")),
    participationLevel: str(pick(raw, "participation_level", "breadth_level")),
    beuInterpretation: str(pick(raw, "beu_interpretation")),
    assetsAnalyzed: num(pick(raw, "assets_analyzed", "assetsAnalyzed")),
    top20Count: num(pick(raw, "top20_count", "top20Count")),
    lastUpdated: str(pick(raw, "last_updated", "lastUpdated")),
    btcChange: num(pick(raw, "btc_change", "btcChange", "btc_change_24h")),
    assets: toAssets(raw.assets),
    distribution: toDistribution(raw.distribution),
    history: toHistory(raw.history),
  };
}

export async function fetchMarket(signal: AbortSignal): Promise<MarketData> {
  const timeout = AbortSignal.timeout(API.timeoutMs);
  const res = await fetch(API.url, {
    headers: { Accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.any([signal, timeout]),
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return normalize((await res.json()) as Raw);
}
