import { Seo } from "../components/Seo";
import { Page, PageHead } from "../components/Page";
import { useI18n } from "../lib/i18n";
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

export default function Tests() {
  const { t } = useI18n();

  // 1. Typage des données
  interface MarketDataPoint {
    observation: number;
    ngi: number;
    btcPrice: number;
    marker?: {
      direction: "up" | "down";
      color: string;
    };
    ngiLabel?: string;
    btcLabel?: string;
  }

  // 2. Jeu de données fidèle à l'image
  const marketData: MarketDataPoint[] = [
    { observation: 0, ngi: 0.57, btcPrice: 47600 },
    {
      observation: 1,
      ngi: 0.57,
      btcPrice: 47740,
      marker: { direction: "down", color: "#ff7f0e" },
    },
    { observation: 2, ngi: 0.57, btcPrice: 47900 },
    {
      observation: 3,
      ngi: 0.57,
      btcPrice: 48230,
      marker: { direction: "down", color: "#2ca02c" },
    },
    {
      observation: 4,
      ngi: 0.57,
      btcPrice: 48220,
      marker: { direction: "up", color: "#d62728" },
    },
    {
      observation: 5,
      ngi: 0.57,
      btcPrice: 48120,
      marker: { direction: "up", color: "#9467bd" },
    },
    { observation: 6, ngi: 0.57, btcPrice: 47880 },
    {
      observation: 7,
      ngi: 0.57,
      btcPrice: 47220,
      marker: { direction: "up", color: "#8c564b" },
    },
    { observation: 8, ngi: 0.57, btcPrice: 47530 },
    {
      observation: 9,
      ngi: 0.57,
      btcPrice: 47470,
      marker: { direction: "up", color: "#e377c2" },
    },
    { observation: 10, ngi: 0.57, btcPrice: 47410 },
    {
      observation: 11,
      ngi: 0.57,
      btcPrice: 47450,
      marker: { direction: "down", color: "#7f7f7f" },
    },
    { observation: 12, ngi: 0.568, btcPrice: 47310 },
    {
      observation: 13,
      ngi: 0.566,
      btcPrice: 47330,
      marker: { direction: "down", color: "#bcbd22" },
    },
    { observation: 14, ngi: 0.563, btcPrice: 46950 },
    { observation: 15, ngi: 0.562, btcPrice: 46880 },
    { observation: 16, ngi: 0.563, btcPrice: 47310 },
    {
      observation: 17,
      ngi: 0.572,
      btcPrice: 47220,
      marker: { direction: "up", color: "#17becf" },
    },
    { observation: 18, ngi: 0.567, btcPrice: 46720 },
    { observation: 19, ngi: 0.518, btcPrice: 46610 },
    { observation: 20, ngi: 0.566, btcPrice: 46660 },
    {
      observation: 21,
      ngi: 0.568,
      btcPrice: 46580,
      marker: { direction: "up", color: "#1f77b4" },
    },
    { observation: 22, ngi: 0.572, btcPrice: 46850 },
    { observation: 23, ngi: 0.56, btcPrice: 46250 },
    {
      observation: 24,
      ngi: 0.56,
      btcPrice: 46520,
      marker: { direction: "down", color: "#ff7f0e" },
    },
    { observation: 25, ngi: 0.56, btcPrice: 46910 },
    { observation: 26, ngi: 0.553, btcPrice: 46890 },
    {
      observation: 27,
      ngi: 0.5529,
      btcPrice: 46990,
      marker: { direction: "down", color: "#2ca02c" },
      ngiLabel: "NGI 0.5529",
    },
    { observation: 28, ngi: 0.5529, btcPrice: 46750 },
    {
      observation: 29,
      ngi: 0.5529,
      btcPrice: 46688,
      marker: { direction: "up", color: "#d62728" },
    },
  ];

  return (
    <Page>
      <Seo
        title={t("about.title")}
        description={t("about.desc")}
        path="/test"
      />
      <PageHead
        h1={`Page de tests`}
        lead={`Je teste differents elements pour ameliorer NyangonQuant`}
      />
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
              domain={[0, 29]}
              ticks={[0, 5, 10, 15, 20, 25]}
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
              ticks={[0.0, 0.2, 0.4, 0.6, 0.8, 1.0]}
              tickFormatter={(val) => val.toFixed(1)}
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
              domain={[46150, 48350]}
              ticks={[
                46250, 46500, 46750, 47000, 47250, 47500, 47750, 48000, 48250,
              ]}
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
              formatter={(value?: ValueType, name?: NameType) =>
                name === "BTC"
                  ? [`$${value?.toLocaleString()}`, name]
                  : [value, name]
              }
              labelFormatter={(label) => <strong>Observation {label}</strong>}
            />

            {/* Légende en haut à gauche */}
            <Legend
              position={{ x: `19%`, y: -5 }}
              wrapperStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                padding: "6px 12px",
                fontSize: "12px",
              }}
            />

            {/* Courbe NGI + Remplissage bleu pâle */}
            <Area
              yAxisId="left"
              type="linear"
              dataKey="ngi"
              name="NGI"
              stroke="#38bdf8"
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
              stroke="#22c55e"
              strokeWidth={2.2}
              dot={false}
              isAnimationActive={true}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Page>
  );
}
