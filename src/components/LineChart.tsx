import { useWidth } from "../hooks/useWidth";
import { useI18n } from "../lib/i18n";
import { CHART } from "../lib/theme";
import type { HistoryPoint, MarketDataPoint } from "../lib/market";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";


const H = 280, M = { l: 44, r: 12, t: 12, b: 30 };
const pad = (n: number) => String(n).padStart(2, "0");

export function LineChart2({ points }: { points: HistoryPoint[] }) {
  const { t, lang } = useI18n();
  const [ref, w] = useWidth<HTMLDivElement>();
  const data = points.map((p) => ({ x: Date.parse(p.t), ngi: p.ngi, br: p.breadth / 100 }));
  if (data.length < 2) return <p className="text-slate-500">{t("dash.noChart")}</p>;

  const x0 = data[0].x, x1 = data[data.length - 1].x;
  const top = Math.max(1, Math.ceil(Math.max(...data.map((d) => Math.max(d.ngi, d.br))) / 0.25) * 0.25);
  const sx = (x: number) => M.l + ((x - x0) / (x1 - x0 || 1)) * (w - M.l - M.r);
  const sy = (y: number) => M.t + (1 - y / top) * (H - M.t - M.b);
  const yTicks = Array.from({ length: Math.round(top / 0.25) + 1 }, (_, i) => i * 0.25);
  const span = x1 - x0;
  const step = span > 12 * 3600_000 ? 4 * 3600_000 : span > 3 * 3600_000 ? 3600_000 : 15 * 60_000;
  const xTicks: number[] = [];
  for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step) xTicks.push(x);
  const hh = (x: number) => { const d = new Date(x); return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`; };
  const line = (k: "ngi" | "br") => data.map((d) => `${sx(d.x).toFixed(1)},${sy(d[k]).toFixed(1)}`).join(" ");
  const last = data[data.length - 1];
  const nf = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  console.log("xTicks data:", xTicks);
  console.log("yTicks data:", yTicks);
  return (
    <div ref={ref} className="w-full">
      <ul className="mb-2 flex gap-4 text-sm text-slate-300">
        <li className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: CHART.ngi }} />NGI <strong className="text-white">{last.ngi.toFixed(4)}</strong></li>
        <li className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: CHART.breadth }} />Breadth <strong className="text-white">{(last.br * 100).toFixed(1)} %</strong></li>
      </ul>
      {w > 0 && (
        <svg width={w} height={H} role="img" aria-label={`${t("dash.chartTitle")}: NGI ${last.ngi.toFixed(4)}, Breadth ${(last.br * 100).toFixed(1)} %`}>
          {yTicks.map((y) => (
            <g key={y}>
              <line x1={M.l} x2={w - M.r} y1={sy(y)} y2={sy(y)} stroke={CHART.grid} />
              <text x={M.l - 8} y={sy(y) + 4} textAnchor="end" fontSize="11" fill={CHART.axis}>{nf.format(y)}</text>
            </g>
          ))}
          {xTicks.map((x) => (
            <g key={x}>
              <line x1={sx(x)} x2={sx(x)} y1={M.t} y2={H - M.b} stroke={CHART.grid} />
              <text x={sx(x)} y={H - 8} textAnchor="middle" fontSize="11" fill={CHART.axis}>{hh(x)}</text>
            </g>
          ))}
          <polyline points={line("br")} fill="none" stroke={CHART.breadth} strokeWidth="2" strokeLinejoin="round" />
          <polyline points={line("ngi")} fill="none" stroke={CHART.ngi} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )}
      <p className="mt-1 text-xs text-slate-500">{t("dash.chartNote")}</p>
    </div>
  );
}
export function LineChart({ points }: { points: HistoryPoint[] }) {
  const { t, lang } = useI18n();
  const [ref, w] = useWidth<HTMLDivElement>();
  const dataPoints = [...points]
  
  dataPoints.sort((a, b) => a.btcPrice-b.btcPrice);

  const lastBtc = dataPoints[dataPoints.length - 1]?.btcPrice ?? 0;
  const marketData: MarketDataPoint[] = points.map((p)=>({
    observation: Date.parse(p.t),
    ngi: p.ngi,
    breadth: p.breadth / 100,
    btcPrice: p.btcPrice,
    btcPercent: p.btcPrice / lastBtc,
  }))
  
  const top = Math.max(1, Math.ceil(Math.max(...marketData.map((d) => Math.max(d.ngi, d.btcPercent))) / 0.25) * 0.25);
  const yTicks = Array.from({ length: Math.round(top / 0.25) + 1 }, (_, i) => i * 0.25);
  const nf = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const x0 = marketData[0].observation, x1 = marketData[marketData.length - 1].observation;
  const span = x1 - x0;
  const step = span > 12 * 3600_000 ? 4 * 3600_000 : span > 3 * 3600_000 ? 3600_000 : 15 * 60_000;
  const xTicks: number[] = [];
  for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step) xTicks.push(x);
  const hh = (x: number) => { const d = new Date(x); return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`; };
  const last = marketData[marketData.length - 1];

  const btcTicks = marketData.map((d) => d.btcPrice).sort();

  console.log("xTicks data:", xTicks);
  console.log("xTicks.map(x=>hh(x)) data:", xTicks.map(x=>hh(x)));
  console.log("yTicks data:", yTicks);
  console.log("btcTicks data:", btcTicks);
  return (
    <div ref={ref} className="w-full">
      <ul className="mb-2 flex gap-4 text-sm text-slate-300">
        <li className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: CHART.ngi }} />NGI <strong className="text-white">{last.ngi.toFixed(4)}</strong></li>
        <li className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: CHART.breadth }} />Breadth <strong className="text-white">{(last.breadth * 100).toFixed(1)} %</strong></li>
        <li className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: CHART.btcPrice }} />BTC Price <strong className="text-white">{nf.format(last.btcPrice)}</strong></li>
      </ul>
      {w > 0 && (

      <div className="max-w-2xl h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={marketData}
            margin={{ top: 15, right: 30, left: 10, bottom: 25 }}
          >
            {/* Grille légère */}
            <CartesianGrid stroke="#e5e7eb" strokeWidth={0.8} />

            {/* Axe X : Observation */}
            <XAxis
              dataKey="observation"
              type="number"
              domain={[xTicks[0], xTicks[xTicks.length - 1]]}
              ticks={xTicks}
              tickFormatter={(val) => hh(val)}
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              stroke="rgba(148,163,184,.15)"
              label={{
                value: "Observation",
                position: "insideBottom",
                offset: -15,
                fontSize: 13,
                fill: "#94a3b8",
              }}
            />

            {/* Axe Y Gauche : NGI */}
            <YAxis
              yAxisId="left"
              domain={[0.0, 1.0]}
              ticks={yTicks.map(y=>nf.format(y)).slice(0, 6)}
              // tickFormatter={(val) => val.toFixed(1)}
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              stroke="rgba(148,163,184,.15)"
              label={{
                value: "NGI",
                angle: -90,
                position: "insideLeft",
                style: {
                  textAnchor: "middle",
                  fontWeight: "bold",
                  fontSize: 13,
                  fill: "#94a3b8",
                },
              }}
            />

            {/* Axe Y Droit : BTC Price (USD) */}
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={[btcTicks[0], btcTicks[btcTicks.length - 1]]}
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              stroke="rgba(148,163,184,.15)"
              label={{
                value: "BTC Price (USD)",
                angle: -90,
                position: "insideRight",
                offset: -10,
                style: {
                  textAnchor: "middle",
                  fontWeight: "bold",
                  fontSize: 13,
                  fill: "#94a3b8",
                },
              }}
            />

            <Tooltip
              formatter={(value?: ValueType, name?: NameType) =>{
                console.log("Tooltip formatter:", value, name);
                return name === "BTC"
                  ? [`$${value?.toLocaleString()}`, name]
                  : [value, name]}
              }
              labelFormatter={(label) => <strong>Observation {label}</strong>}
            />

            {/* Légende en haut à gauche */}
            {/* <Legend
              position={{ x: `19%`, y: -5 }}
              wrapperStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                padding: "6px 12px",
                fontSize: "12px",
              }}
            /> */}

            {/* Courbe NGI + Remplissage bleu pâle */}
            <Area
              yAxisId="left"
              type="linear"
              dataKey="ngi"
              name="NGI"
              stroke={CHART.ngi}
              strokeWidth={2.5}
              fill="#1f77b4"
              fillOpacity={0.12}
              activeDot={{ r: 6 }}
              isAnimationActive={true}
            />

            {/* Courbe BTC */}
            <Line
              yAxisId="right"
              type="linear"
              dataKey="btcPrice"
              name="BTC"
              stroke={CHART.btcPrice}
              strokeWidth={2.2}
              dot={false}
              isAnimationActive={true}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      )}
      <p className="mt-1 text-xs text-slate-500">{t("dash.chartNote")}</p>
    </div>
  );
}
