import { useCallback, useEffect, useRef, useState } from "react";
import { fetchMarket, type MarketData } from "../lib/market";
import { API } from "../lib/site";

export type ApiStatus = "loading" | "online" | "stale" | "offline";
const KEY = "nq:last-valid-v2";

function readCache(): MarketData | null {
  try { const s = localStorage.getItem(KEY); return s ? (JSON.parse(s) as MarketData) : null; } catch { return null; }
}

/** Interroge l'API toutes les 60 s (pause quand l'onglet est caché). Ne fabrique jamais de valeurs. */
export function useMarketData() {
  const [data, setData] = useState<MarketData | null>(() => readCache());
  const [status, setStatus] = useState<ApiStatus>("loading");
  const ctrl = useRef<AbortController | null>(null);

  const load = useCallback(async () => {
    ctrl.current?.abort();
    const c = (ctrl.current = new AbortController());
    try {
      const d = await fetchMarket(c.signal);
      setData(d); setStatus("online");
      try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* quota / mode privé */ }
    } catch {
      if (c.signal.aborted) return;
      setStatus(readCache() ? "stale" : "offline");
    }
  }, []);

  useEffect(() => {
    void load();
    const tick = () => { if (!document.hidden) void load(); };
    const id = setInterval(tick, API.refreshMs);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", tick); ctrl.current?.abort(); };
  }, [load]);

  return { data, status, refresh: load };
}
