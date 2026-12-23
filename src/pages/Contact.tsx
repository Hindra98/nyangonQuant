import { Seo } from "../components/Seo";
import { Card } from "../components/Cards";
import { Page, PageHead } from "../components/Page";
import { useI18n } from "../lib/i18n";
import { SITE } from "../lib/site";

export default function Contact() {
  const { t } = useI18n();
  return (
    <Page>
      <Seo
        title={t("contact.title")}
        description={t("contact.desc")}
        path="/contact"
      />
      <PageHead h1={t("contact.h1")} lead={t("contact.lead")} />
      <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
        <Card>
          <h2 className="text-sm font-semibold text-slate-400">
            {t("contact.email")}
          </h2>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-2 block break-all text-lg font-bold text-white hover:text-sky-brand"
          >
            {SITE.email}
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-5 inline-flex rounded-xl bg-sky-brand px-5 py-3 font-bold text-night-950 hover:bg-sky-300"
          >
            {t("contact.btn")}
          </a>
        </Card>
        <Card>
          <h2 className="text-sm font-semibold text-slate-400">
            {t("contact.social")}
          </h2>
          <ul className="mt-3 space-y-2">
            {SITE.socials.map(({ icon: Icon, ...s }) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  title={s.title}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={s.title}
                  className="font-bold text-white hover:text-sky-brand flex items-center gap-2"
                >
                  <Icon className="h-5 w-5" />
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Page>
  );
}
