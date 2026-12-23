import { useState } from "react";
import { useI18n } from "../lib/i18n";
import { fmt } from "../lib/format";
import type { Asset } from "../lib/market";

const hue = (sym: string) => `hsl(${[...sym].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7)} 55% 42%)`;

/** Logo : champ `logo` de l'API (ex. /logos/btc.svg) si présent, sinon pastille colorée avec l'initiale. */
function AssetLogo({ a }: { a: Asset }) {
  const [broken, setBroken] = useState(false);
  if (a.logo && !broken) return <img src={a.logo} alt="" width={24} height={24} referrerPolicy="no-referrer" decoding="async" className="size-6 rounded-full" loading="lazy" onError={() => setBroken(true)} />;
  return <span aria-hidden="true" className="grid size-6 place-items-center rounded-full text-xs font-extrabold text-white" style={{ background: a.color ?? hue(a.symbol) }}>{a.symbol[0]}</span>;
}

export function AssetsTable({ assets }: { assets: Asset[] }) {
  const { t, lang } = useI18n();
  const all = [["O/R", "or"], ["I", "i"], ["Risk", "risk"], ["U", "u"], ["V", "v"], ["T", "t"]] as const;
  const cols = all.filter(([, k]) => k !== "or" || assets.some((a) => a.or !== null)); // O/R : non fourni par l'API pour l'instant
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-136 text-sm">
        <thead>
          <tr className="border-b border-white/8 text-left text-slate-400">
            <th scope="col" className="py-2 pr-2 font-semibold">{t("tbl.rank")}</th>
            <th scope="col" className="py-2 pr-2 font-semibold">{t("tbl.symbol")}</th>
            <th scope="col" className="py-2 pr-2 font-semibold">{t("tbl.name")}</th>
            {cols.map(([h]) => <th key={h} scope="col" className="py-2 pr-2 text-right font-semibold">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {assets.map((a) => (
            <tr key={a.symbol} className="border-b border-white/5 last:border-0">
              <td className="py-2.5 pr-2 text-slate-400">{a.rank}</td>
              <td className="py-2.5 pr-2"><span className="flex items-center gap-2 font-bold text-white"><AssetLogo a={a} />{a.symbol}</span></td>
              <td className="py-2.5 pr-2 text-slate-300">{a.name}</td>
              {cols.map(([h, k]) => (
                <td key={h} className={`py-2.5 pr-2 text-right ${k === "or" ? "font-bold text-up" : "text-slate-200"}`}>{fmt(a[k], 2, lang)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
