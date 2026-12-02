import { Seo } from "../components/Seo";
import { Card } from "../components/Cards";
import { Page, PageHead } from "../components/Page";
import { useI18n } from "../lib/i18n";

export default function Technology() {
  const { t } = useI18n();
  const items = [["NGI – Nyangon Global Index", "tech.ngi"], ["Market Breadth", "tech.breadth"], ["BEU – Breadth Expansion Unit", "tech.beu"]] as const;
  return (
    <Page>
      <Seo title={t("tech.title")} description={t("tech.desc")} path="/technology" />
      <PageHead h1={t("tech.h1")} lead={t("tech.lead")} />
      <div className="grid gap-4 md:grid-cols-3">
        {items.map(([h, k]) => <Card key={k}><h2 className="text-xl font-bold text-white">{h}</h2><p className="mt-3 text-slate-400">{t(k)}</p></Card>)}
      </div>
      <Card className="mt-6">
        <p className="mb-4 font-semibold text-white">{t("tech.flow")}</p>
        <ol className="flex flex-col items-stretch gap-2 text-center text-sm font-semibold sm:flex-row sm:items-center">
          {[t("tech.engine"), t("tech.api"), t("tech.site")].map((s, i) => (
            <li key={s} className="flex flex-1 items-center gap-2"><span className="flex-1 rounded-xl border border-sky-brand/30 bg-sky-brand/10 px-4 py-3 text-sky-brand">{s}</span>{i < 2 && <span aria-hidden="true" className="hidden text-slate-500 sm:inline">→</span>}</li>
          ))}
        </ol>
      </Card>
    </Page>
  );
}
