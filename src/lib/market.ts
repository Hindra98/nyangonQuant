import { API } from "./site";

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
  history?: { ngi: number[]; breadth: number[] };
}

type Raw = Record<string, unknown>;

const num = (v: unknown): number | null => {
  const n = typeof v === "string" ? Number(v) : v;
  return typeof n === "number" && Number.isFinite(n) ? n : null;
};
const str = (v: unknown): string | null => (typeof v === "string" && v.trim() ? v.trim() : null);
const pick = (r: Raw, ...keys: string[]) => keys.map((k) => r[k]).find((v) => v !== undefined && v !== null);
const series = (v: unknown): number[] | null =>
  Array.isArray(v) ? v.map(num).filter((n): n is number => n !== null) : null;

/** Adaptez UNIQUEMENT cette fonction si les noms de champs de l'API changent. */
export function normalize(raw: Raw): MarketData {
  const ngi = num(pick(raw, "ngi", "NGI"));
  const marketBreadth = num(pick(raw, "market_breadth", "marketBreadth", "breadth"));
  if (ngi === null || marketBreadth === null) throw new Error("Invalid API payload");
  const h = raw.history as Raw | undefined;
  const hn = series(h?.ngi), hb = series(h?.breadth);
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
    history: hn && hb && hn.length > 1 ? { ngi: hn, breadth: hb } : undefined,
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
