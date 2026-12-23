import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { Card } from "../components/Cards";
import { Delta } from "../components/Delta";
import { useI18n } from "../lib/i18n";
import { fmt, tone, toneClass } from "../lib/format";
import { useMarketData } from "../hooks/useMarketData";
import { RichText } from "../components/RichText";

export default function Home() {
  const { t, lang } = useI18n();
  const { data, status } = useMarketData();
  const live = status === "online" ? data : null;
  const pillars = [["home.p1t", "home.p1d"], ["home.p2t", "home.p2d"], ["home.p3t", "home.p3d"]] as const;
  return (
    <>
      <Seo title={t("home.title")} description={t("home.desc")} path="/" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-sm font-semibold text-sky-brand">NyangonQuant</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">{t("home.h1")}</h1>
          <p className="mt-6 max-w-xl text-lg text-slate-400">{t("home.lead")}</p>
          <Link to="/market-dashboard" className="mt-8 inline-flex rounded-xl bg-sky-brand px-6 py-3.5 font-bold text-night-950 transition hover:bg-sky-300">{t("home.cta")}</Link>
        </div>
        <Card className="min-h-56">
          <h2 className="text-sm font-semibold text-slate-400">{t("home.snapshot")}</h2>
          {live ? (
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div><dt className="text-xs text-slate-500">NGI</dt><dd className="text-3xl font-extrabold text-white">{fmt(live.ngi, 4, lang)}</dd><Delta value={live.dNgi} /></div>
              <div><dt className="text-xs text-slate-500">Market Breadth</dt><dd className="text-3xl font-extrabold text-white">{fmt(live.marketBreadth*100, 2, lang)} %</dd><Delta value={live.dBreadth} digits={2} /></div>
              {live.marketState && <div className="col-span-2"><span className={`inline-block rounded-lg border px-3 py-1 text-sm font-bold ${toneClass[tone(live.marketState)]}`}>{live.marketState}</span></div>}
            </dl>
          ) : <p className="mt-6 text-slate-500">{t("dash.unavailable")}</p>}
        </Card>
      </div>
      <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-3">
        {pillars.map(([a, b], i) => (
          <Card key={a}><h2 className="font-bold text-white">{["NGI", "Market Breadth", "BEU"][i]} – {t(a)}</h2><p className="mt-2 text-slate-400"><RichText text={t(b)} /></p></Card>
        ))}
      </div>
    </>
  );
}
