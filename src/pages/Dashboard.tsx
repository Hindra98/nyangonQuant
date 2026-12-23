import { Seo } from "../components/Seo";
import { Card, KpiCard, StateCard } from "../components/Cards";
import { AssetsTable } from "../components/AssetsTable";
import { LineChart } from "../components/LineChart";
import { Donut } from "../components/Donut";
import { Delta } from "../components/Delta";
import { Page, PageHead } from "../components/Page";
import { useI18n } from "../lib/i18n";
import { fmt, fmtDate } from "../lib/format";
import { CHART } from "../lib/theme";
import { useMarketData } from "../hooks/useMarketData";

const Mini = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-xl border border-white/8 bg-night-950/40 p-4">
    <dt className="text-xs font-semibold text-slate-400">{label}</dt>
    <dd className="mt-1.5 text-2xl font-extrabold text-white">{children}</dd>
  </div>
);

export default function Dashboard() {
  const { t, lang } = useI18n();
  const { data: d, status } = useMarketData();
  const statusLabel = {
    loading: t("dash.loading"),
    online: t("dash.online"),
    stale: t("dash.stale"),
    offline: t("dash.offline"),
  }[status];
  const dot = {
    loading: "bg-slate-500",
    online: "bg-up",
    stale: "bg-warn",
    offline: "bg-down",
  }[status];
  // const dir = (x: number | null) => (x === null ? null : x > 0 ? t("dash.interp.up") : x < 0 ? t("dash.interp.down") : t("dash.interp.flat"));
  const hist = d?.history ?? [];

  return (
    <Page>
      <Seo
        title={t("dash.title")}
        description={t("dash.desc")}
        path="/market-dashboard"
      />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PageHead h1={t("dash.h1")} lead={t("dash.lead")} />
        {/* <button onClick={() => void refresh()} className="mb-10 rounded-xl border border-sky-brand/40 px-4 py-2.5 text-sm font-bold text-sky-brand hover:bg-sky-brand/10">{t("dash.refresh")}</button> */}
      </div>

      <div role="status" aria-live="polite">
        {d?.mock && (
          <p className="mb-6 rounded-xl border border-sky-brand/30 bg-sky-brand/10 px-4 py-3 text-sky-brand">
            {t("dash.demo")}
          </p>
        )}
        {d?.stale && status === "online" && (
          <p className="mb-6 rounded-xl border border-warn/30 bg-warn/10 px-4 py-3 text-warn">
            {t("dash.cacheStale")} {d.cacheAgeSeconds ?? "—"} {t("dash.sec")}
          </p>
        )}
        {status === "stale" && d && (
          <p className="mb-6 rounded-xl border border-warn/30 bg-warn/10 px-4 py-3 text-warn">
            {t("dash.unavailable")}. {t("dash.staleMsg")}{" "}
            {fmtDate(d.lastUpdated, lang)}
          </p>
        )}
        {status === "offline" && !d && (
          <p className="mb-6 rounded-xl border border-down/30 bg-down/10 px-4 py-3 text-down">
            {t("dash.unavailable")}. {t("dash.noData")}
          </p>
        )}
      </div>

      {d && (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <KpiCard
              title={t("dash.ngi")}
              value={d.ngi}
              delta={d.dNgi}
              digits={4}
              deltaDigits={4}
              spark={hist.map((p) => p.ngi)}
              color={CHART.ngi}
              extra={
                <p className="text-slate-400">
                  {t("dash.updated")} : {fmtDate(d.lastUpdated, lang)}
                </p>
              }
            />
            <KpiCard
              title={t("dash.breadth")}
              value={d.marketBreadth * 100}
              suffix=" %"
              delta={d.dBreadth}
              digits={2}
              deltaDigits={2}
              spark={hist.map((p) => p.breadth)}
              color={CHART.breadth}
              extra={
                <>
                  <div
                    className="h-2 overflow-hidden rounded-full bg-night-700"
                    role="img"
                    aria-label={`${d.marketBreadth} %`}
                  >
                    <div
                      className="h-full rounded-full bg-up"
                      style={{
                        width: `${Math.min(100, Math.max(0, d.marketBreadth))}%`,
                      }}
                    />
                  </div>
                </>
              }
            />
            <KpiCard
              title={t("dash.beu")}
              value={d.beu}
              delta={null}
              digits={2}
              deltaDigits={2}
            />
          </div>
          {(d.marketState || d.marketRegime) && (
            <div className="grid gap-4 md:grid-cols-2">
              {d.marketState && (
                <StateCard title={t("dash.state")} value={d.marketState} />
              )}
              {d.marketRegime && (
                <StateCard title={t("dash.regime")} value={d.marketRegime} />
              )}
            </div>
          )}

          {/* Ligne 1 : tableau + indicateurs clés */}
          <div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <Card>
              <h2 className="mb-3 font-bold text-white">{t("dash.opps")}</h2>
              {d.assets.length ? (
                <AssetsTable assets={d.assets} />
              ) : (
                <p className="text-slate-500">—</p>
              )}
            </Card>
            <Card>
              <h2 className="mb-3 font-bold text-white">{t("dash.keys")}</h2>
              <dl className="grid grid-cols-2 gap-3">
                <Mini label="NGI">
                  {fmt(d.ngi, 4, lang)}
                  <div className="text-sm">
                    <Delta value={d.dNgi} />
                  </div>
                </Mini>
                <Mini label="Market Breadth">
                  {fmt(d.marketBreadth * 100, 2, lang)} %
                  <div className="text-sm">
                    <Delta value={d.dBreadth} digits={1} suffix=" %" />
                  </div>
                </Mini>
                <Mini label={t("dash.btc")}>
                  <span
                    className={
                      d.btcChange === null
                        ? ""
                        : d.btcChange >= 0
                          ? "text-up"
                          : "text-down"
                    }
                  >
                    {fmt(d.btcChange, 1, lang, true)} %
                  </span>
                </Mini>
                <Mini label={t("dash.assets")}>
                  {fmt(d.assetsAnalyzed, 0, lang)}
                </Mini>
              </dl>
            </Card>
          </div>

          {/* Ligne 2 : graphique + répartition */}
          <div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <Card>
              <h2 className="mb-3 font-bold text-white">
                {t("dash.chartTitle")}
              </h2>
              <LineChart points={hist} />
            </Card>
            <Card>
              <h2 className="mb-4 font-bold text-white">
                {t("dash.distTitle")}
              </h2>
              {d.distribution ? (
                <Donut dist={d.distribution} />
              ) : (
                <p className="text-slate-500">—</p>
              )}
            </Card>
          </div>

          <Card>
            <h2 className="text-sm font-semibold text-slate-400">
              {t("dash.info")}
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-6 lg:grid-cols-4">
              <div>
                <dt className="text-xs text-slate-500">{t("dash.assets")}</dt>
                <dd className="text-2xl font-extrabold text-white">
                  {fmt(d.assetsAnalyzed, 0, lang)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{t("dash.top20")}</dt>
                <dd className="text-2xl font-extrabold text-white">
                  {fmt(d.top20Count, 0, lang)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{t("dash.updated")}</dt>
                <dd className="text-lg font-bold text-white">
                  {fmtDate(d.lastUpdated, lang)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">{t("dash.api")}</dt>
                <dd className="flex items-center gap-2 text-lg font-bold text-white">
                  <span className={`size-2.5 rounded-full ${dot}`} />
                  {statusLabel}
                </dd>
              </div>
            </dl>
          </Card>
        </div>
      )}
      {!d && status === "loading" && (
        <p className="text-slate-500">{t("dash.loading")}</p>
      )}
    </Page>
  );
}
