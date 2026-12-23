import { API } from "./site";
import type {
  ApiHistory,
  ApiIndicators,
  ApiMarket,
  ApiTop20,
} from "./api-types";

export interface Asset {
  rank: number;
  symbol: string;
  name: string;
  or: number | null;
  i: number | null;
  risk: number | null;
  u: number | null;
  v: number | null;
  t: number | null;
  color: string | null;
  logo: string | null;
}
export interface HistoryPoint {
  t: string;
  ngi: number;
  breadth: number;
  btcPrice: number;
}
export interface Distribution {
  qualified: number;
  watchPriority: number;
  watchSecondary: number;
  invalidData: number;
}
export interface MarketDataPoint {
  observation: number;
  ngi: number;
  breadth: number;
  btcPrice: number;
  btcPercent: number;
}
export interface MarketData {
  ngi: number;
  marketBreadth: number;
  dNgi: number | null;
  dBreadth: number | null;
  beu: number | null;
  dBeu: number | null;
  btcChange: number | null;
  marketState: string | null;
  marketRegime: string | null;
  assetsAnalyzed: number | null;
  top20Count: number | null;
  lastUpdated: string | null;
  stale: boolean;
  cacheAgeSeconds: number | null;
  mock: boolean;
  assets: Asset[];
  distribution: Distribution | null;
  history: HistoryPoint[];
}

const num = (v: unknown): number | null =>
  typeof v === "number" && Number.isFinite(v) ? v : null;
const str = (v: unknown): string | null =>
  typeof v === "string" && v.trim() ? v.trim() : null;



async function get<T extends { success: boolean }>(
  name: string,
  signal: AbortSignal,
): Promise<T> {
  
  // const base = import.meta.env.VITE_NYANGONQUANT_API_URL;
  // const key = import.meta.env.VITE_NYANGONQUANT_API_KEY;
  // console.log(`Fetching ${name} from ${base} (mock=${API.mock})`);
  // if (!base) throw new Error("Missing NYANGONQUANT_API_URL");
  const url = API.mock ? `/mock/v1/${name}.json` : `/api/v1/${name}`;
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.any([signal, AbortSignal.timeout(API.timeoutMs)]),
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  const body = (await res.json()) as T;
  if (!body.success) throw new Error("API success=false");
  return body;
}

/** Historique : fenêtre des 24 dernières heures, au plus ~200 points. */
function toHistory(h: ApiHistory | null): HistoryPoint[] {
  if (!h || !Array.isArray(h.history)) return [];
  const pts = h.history
    .map((x) => ({
      ms: Date.parse(x.timestamp),
      t: x.timestamp,
      ngi: num(x.ngi),
      breadth: num(x.market_breadth),
      btcPrice: num(x.btc_price),
    }))
    .filter(
      (
        x,
      ): x is {
        ms: number;
        t: string;
        ngi: number;
        breadth: number;
        btcPrice: number;
      } =>
        !Number.isNaN(x.ms) &&
        x.ngi !== null &&
        x.breadth !== null &&
        x.btcPrice !== null,
    )
    .sort((a, b) => a.ms - b.ms);
  if (!pts.length) return [];
  const from = pts[pts.length - 1].ms - 24 * 3600_000;
  const win = pts.filter((p) => p.ms >= from);
  const step = Math.ceil(win.length / 200);
  return win
    .filter((_, i) => i % step === 0 || i === win.length - 1)
    .map(({ t, ngi, breadth, btcPrice }) => ({ t, ngi, breadth, btcPrice }));
}

/** Variation du BEU = dernier point d'historique moins le précédent (l'API ne fournit pas dBEU). */
function lastBeuDelta(h: ApiHistory | null): number | null {
  const v = (h?.history ?? [])
    .map((x) => num(x.beu))
    .filter((n): n is number => n !== null);
  return v.length >= 2 ? v[v.length - 1] - v[v.length - 2] : null;
}

export async function fetchMarket(signal: AbortSignal): Promise<MarketData> {
  const [m, ind, top, hist] = await Promise.allSettled([
    get<ApiMarket>("market", signal),
    get<ApiIndicators>("indicators", signal),
    get<ApiTop20>("top20", signal),
    get<ApiHistory>("history", signal),
  ]);
  if (m.status !== "fulfilled") throw new Error("market unavailable"); // seul /market est indispensable
  const mk = m.value.market;
  const ngi = num(mk?.ngi),
    marketBreadth = num(mk?.market_breadth);
  if (ngi === null || marketBreadth === null)
    throw new Error("Invalid API payload");
  const i = ind.status === "fulfilled" ? ind.value.indicators : null;
  const h = hist.status === "fulfilled" ? hist.value : null;
  const cc = mk.classification_counts;
  const cache = m.value.cache;

  return {
    ngi,
    marketBreadth,
    dNgi: num(i?.dngi),
    dBreadth: num(i?.dbreadth),
    beu: num(i?.beu),
    dBeu: lastBeuDelta(h),
    btcChange: num(mk.btc_change_percent),
    marketState: str(mk.market_state),
    marketRegime: str(mk.market_regime),
    assetsAnalyzed: num(mk.assets_count),
    top20Count: top.status === "fulfilled" ? num(top.value.count) : null,
    lastUpdated: str(m.value.timestamp),
    stale: cache?.stale === true,
    cacheAgeSeconds: num(cache?.age_seconds),
    mock: API.mock,
    assets:
      top.status === "fulfilled" && Array.isArray(top.value.ranking)
        ? top.value.ranking.map((r, idx) => ({
            rank: idx + 1,
            symbol: String(r.symbol).toUpperCase(),
            name: r.name ?? r.symbol,
            or: num(r.o_r),
            i: num(r.asset_index),
            risk: num(r.risk),
            u: num(r.uncertainty),
            v: num(r.volatility),
            t: num(r.trend),
            color: null,
            logo: r?.image_url??null,
          }))
        : [],
    distribution: cc
      ? {
          qualified: cc.qualified_5_of_5,
          watchPriority: cc.watch_priority_4_of_5,
          watchSecondary: cc.watch_secondary_3_of_5,
          invalidData: cc.invalid_data,
        }
      : null,
    history: toHistory(h),
  };
}
