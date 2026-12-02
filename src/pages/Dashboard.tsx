import { Seo } from "../components/Seo";
import { Card, KpiCard, StateCard } from "../components/Cards";
import { Page, PageHead } from "../components/Page";
import { useI18n } from "../lib/i18n";
import { fmt, fmtDate } from "../lib/format";
import { useMarketData } from "../hooks/useMarketData";

export default function Dashboard() {
  const { t, lang } = useI18n();
  const { data, status, refresh } = useMarketData();
  const statusLabel = { loading: t("dash.loading"), online: t("dash.online"), stale: t("dash.stale"), offline: t("dash.offline") }[status];
  const dot = { loading: "bg-slate-500", online: "bg-up", stale: "bg-warn", offline: "bg-down" }[status];
  const dir = (d: number | null) => (d === null ? null : d > 0 ? t("dash.interp.up") : d < 0 ? t("dash.interp.down") : t("dash.interp.flat"));
  const d = data;

  return (
    <Page>
      <Seo title={t("dash.title")} description={t("dash.desc")} path="/market-dashboard" />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PageHead h1={t("dash.h1")} lead={t("dash.lead")} />
        <button onClick={() => void refresh()} className="mb-10 rounded-xl border border-sky-brand/40 px-4 py-2.5 text-sm font-bold text-sky-brand hover:bg-sky-brand/10">{t("dash.refresh")}</button>
      </div>

      <div role="status" aria-live="polite">
        {status === "stale" && d && <p className="mb-6 rounded-xl border border-warn/30 bg-warn/10 px-4 py-3 text-warn">{t("dash.unavailable")}. {t("dash.staleMsg")} {fmtDate(d.lastUpdated, lang)}</p>}
        {status === "offline" && !d && <p className="mb-6 rounded-xl border border-down/30 bg-down/10 px-4 py-3 text-down">{t("dash.unavailable")}. {t("dash.noData")}</p>}
      </div>

      {d && (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <KpiCard title={t("dash.ngi")} value={d.ngi} delta={d.dNgi} digits={4} deltaDigits={4} spark={d.history?.ngi}
              extra={<p className="text-slate-400">{t("dash.updated")} : {fmtDate(d.lastUpdated, lang)}</p>} />
            <KpiCard title={t("dash.breadth")} value={d.marketBreadth} suffix=" %" delta={d.dBreadth} digits={2} deltaDigits={2} spark={d.history?.breadth} color="#22c55e"
              extra={<>
                <div className="h-2 overflow-hidden rounded-full bg-night-700" role="img" aria-label={`${d.marketBreadth} %`}><div className="h-full rounded-full bg-up" style={{ width: `${Math.min(100, Math.max(0, d.marketBreadth))}%` }} /></div>
                {d.participationLevel && <p className="mt-2">{t("dash.level")} : <strong className="text-white">{d.participationLevel}</strong></p>}
              </>} />
            <KpiCard title={t("dash.beu")} value={d.beu} delta={d.dBeu} digits={2} deltaDigits={2}
              extra={<p>{t("dash.interp")} : <strong className="text-white">{d.beuInterpretation ?? dir(d.dBeu) ?? "—"}</strong></p>} />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <StateCard title={t("dash.state")} value={d.marketState} />
            <StateCard title={t("dash.regime")} value={d.marketRegime} />
          </div>
          <Card className="mt-4">
            <h2 className="text-sm font-semibold text-slate-400">{t("dash.info")}</h2>
            <dl className="mt-4 grid grid-cols-2 gap-6 lg:grid-cols-4">
              <div><dt className="text-xs text-slate-500">{t("dash.assets")}</dt><dd className="text-2xl font-extrabold text-white">{fmt(d.assetsAnalyzed, 0, lang)}</dd></div>
              <div><dt className="text-xs text-slate-500">{t("dash.top20")}</dt><dd className="text-2xl font-extrabold text-white">{fmt(d.top20Count, 0, lang)}</dd></div>
              <div><dt className="text-xs text-slate-500">{t("dash.updated")}</dt><dd className="text-lg font-bold text-white">{fmtDate(d.lastUpdated, lang)}</dd></div>
              <div><dt className="text-xs text-slate-500">{t("dash.api")}</dt><dd className="flex items-center gap-2 text-lg font-bold text-white"><span className={`size-2.5 rounded-full ${dot}`} />{statusLabel}</dd></div>
            </dl>
          </Card>
        </>
      )}
      {!d && status === "loading" && <p className="text-slate-500">{t("dash.loading")}</p>}
    </Page>
  );
}
