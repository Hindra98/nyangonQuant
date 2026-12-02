import { useI18n } from "../lib/i18n";
import { CHART } from "../lib/theme";
import type { Distribution } from "../lib/market";

const R = 70, C = 2 * Math.PI * R;

export function Donut({ dist }: { dist: Distribution }) {
  const { t, lang } = useI18n();
  const rows = [
    { label: "Qualified", v: dist.qualified, c: CHART.distribution.qualified },
    { label: "Watch Priority", v: dist.watchPriority, c: CHART.distribution.watchPriority },
    { label: "Watch Secondary", v: dist.watchSecondary, c: CHART.distribution.watchSecondary },
    { label: "Invalid Data", v: dist.invalidData, c: CHART.distribution.invalidData },
  ];
  const total = rows.reduce((a, r) => a + r.v, 0);
  const pct = (v: number) => (total ? (v / total) * 100 : 0);
  const nf = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", { maximumFractionDigits: 0 });
  let acc = 0;
  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <svg viewBox="0 0 200 200" className="size-44 shrink-0 -rotate-90" role="img" aria-label={rows.map((r) => `${r.label} ${r.v}`).join(", ")}>
        <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(148,163,184,.12)" strokeWidth="26" />
        {total > 0 && rows.map((r) => {
          const len = (r.v / total) * C; const off = acc; acc += len;
          return r.v > 0 ? <circle key={r.label} cx="100" cy="100" r={R} fill="none" stroke={r.c} strokeWidth="26" strokeDasharray={`${Math.max(len - 2, 0)} ${C}`} strokeDashoffset={-off} /> : null;
        })}
        <g transform="rotate(90 100 100)" textAnchor="middle" fill="#fff">
          <text x="100" y="104" fontSize="30" fontWeight="800">{nf.format(total)}</text>
          <text x="100" y="124" fontSize="12" fill="#94a3b8">{t("dash.assetsUnit")}</text>
        </g>
      </svg>
      <ul className="w-full space-y-2.5 text-sm">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-slate-300"><span className="size-2.5 rounded-full" style={{ background: r.c }} />{r.label}</span>
            <span className="font-semibold text-white">{nf.format(r.v)} <span className="text-slate-500">({nf.format(pct(r.v))} %)</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}
