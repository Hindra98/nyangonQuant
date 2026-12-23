import { Seo } from "../components/Seo";
import { Page, PageHead } from "../components/Page";
import { useI18n } from "../lib/i18n";
import { RichText } from "../components/RichText";

export default function About() {
  const { t } = useI18n();
  const blocks = [["about.origin", "about.originT"], ["about.vision", "about.visionT"], ["about.mission", "about.missionT"], ["about.approach", "about.approachT"], ["about.future", "about.futureT"]] as const;
  return (
    <Page>
      <Seo title={t("about.title")} description={t("about.desc")} path="/about" />
      <PageHead h1={t("about.h1")} lead={t("about.lead")} />
      <div className="max-w-2xl divide-y divide-white/8">
        {blocks.map(([h, p]) => <section key={h} className="py-6"><h2 className="text-xl font-bold text-white">{t(h)}</h2><p className="mt-2 text-slate-400">{t(p)}</p></section>)}
      </div>
      <div className="max-w-2xl divide-y divide-white/8 border-t border-white/8 pt-6 text-justify">
        {blocks.map(([h, p]) => <section key={h} className="py-6"><h2 className="text-xl font-bold text-white">{t(h)}</h2><p className="mt-2 text-slate-400"><RichText text={t(p)} /></p></section>)}
      </div>
    </Page>
  );
}
