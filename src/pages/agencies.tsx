import { LocalLink } from "@/components/LocalLink";
import { CaseCards } from "@/components/page/CaseCards";
import { Checklist } from "@/components/page/Checklist";
import { Closing } from "@/components/page/Closing";
import { FaqSection } from "@/components/page/Faq";
import { FeaturedCase } from "@/components/page/FeaturedCase";
import { PageHero } from "@/components/page/PageHero";
import { PageLayout } from "@/components/page/PageLayout";
import { Arrow } from "@/components/site/Arrow";
import { focusRing, sectionTitle } from "@/components/site/styles";
import { agencies, agencyCases, agencyServices } from "@/content/agencies";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Lang } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/locale";
import { localize, useLocalized } from "@/i18n/text";
import { getService } from "@/lib/services";
import { absoluteUrl, jsonLd, pageMeta, personSchema } from "@/lib/seo";

const PATH = "/for-agencies";

/** <head> for /for-agencies and /es/para-agencias */
export function agenciesHead(lang: Lang) {
  const c = localize(agencies, lang);
  const url = absoluteUrl(localizePath(PATH, lang));
  const home = absoluteUrl(localizePath("/", lang));
  return {
    ...pageMeta({
      title: c.title,
      description: c.description,
      path: PATH,
      lang,
      socialTitle: c.headline,
      imageAlt: "Sebastián Jara",
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            "@id": `${url}#service`,
            url,
            name: c.name,
            description: c.description,
            serviceType: "White-label design for agencies",
            inLanguage: lang,
            provider: { "@id": personSchema["@id"] },
            audience: { "@type": "BusinessAudience", name: c.name },
            availableLanguage: ["English", "Spanish"],
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: lang === "es" ? "Inicio" : "Home",
                item: home,
              },
              { "@type": "ListItem", position: 2, name: c.name, item: url },
            ],
          },
          personSchema,
        ],
      }),
    ],
  };
}

export function AgenciesPage() {
  const { lang, t } = useLanguage();
  const c = useLocalized(agencies);
  return (
    <PageLayout backTo="/">
      <PageHero
        label={c.name}
        title={c.headline}
        intro={c.intro}
        cta="agencies_top"
        need="agency"
        seeCase
        picture="agencies"
      />

      <section className="flex flex-col gap-7 px-2 pt-14">
        <h2 className={sectionTitle}>{c.when.title}</h2>
        <ul className="grid gap-x-8 gap-y-2 md:grid-cols-3">
          {c.when.list.map((item) => (
            <li key={item.title} className="flex flex-col gap-3 border-t-2 border-input pb-6 pt-5">
              <h3 className="brand-display text-balance text-[26px] leading-[1.12] tracking-[-0.03em]">
                {item.title}
              </h3>
              <p className="text-[17px] leading-[1.55] text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <FeaturedCase slug="paw-royalty" copy={c.featured} />

      <Checklist title={c.how.title} items={c.how.list} />

      <section className="flex flex-wrap gap-x-20 gap-y-8 px-2 pb-2 pt-14">
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-5 max-sm:basis-full">
          <h2 className={sectionTitle}>{c.prices.title}</h2>
          <p className="max-w-[420px] text-[17px] leading-[1.55] text-muted-foreground">
            {c.prices.note}
          </p>
        </div>
        <ul className="min-w-0 flex-[2_1_520px] border-t border-border max-sm:basis-full">
          {agencyServices.map((slug) => {
            const service = getService(slug)![lang];
            return (
              <li key={slug} className="border-b border-border">
                <LocalLink
                  to={`/services/${slug}`}
                  className={`group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 ${focusRing}`}
                >
                  <span className="text-xl font-medium leading-snug transition-colors group-hover:text-accent-1">
                    {service.name}
                    <Arrow />
                  </span>
                  <span className="text-[17px] text-muted-foreground">
                    {t.service.from} {service.price.amount.replace(" ", "\u00a0")}
                  </span>
                </LocalLink>
              </li>
            );
          })}
        </ul>
      </section>

      <CaseCards slugs={agencyCases} />
      <FaqSection title={t.service.faq} items={c.faq} />
      <Closing kind="service" need="agency" />
    </PageLayout>
  );
}
