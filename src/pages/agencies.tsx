import { ArrowRight } from "lucide-react";
import { LocalLink } from "@/components/LocalLink";
import { CaseCards } from "@/components/page/CaseCards";
import { Checklist } from "@/components/page/Checklist";
import { Closing } from "@/components/page/Closing";
import { FaqSection } from "@/components/page/Faq";
import { FeaturedCase } from "@/components/page/FeaturedCase";
import { PageLayout } from "@/components/page/PageLayout";
import { Arrow } from "@/components/site/Arrow";
import { SectionLink } from "@/components/site/SectionLink";
import { focusRing, sectionTitle } from "@/components/site/styles";
import { agencies, agencyCases, agencyServices } from "@/content/agencies";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Lang } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/locale";
import { localize, useLocalized } from "@/i18n/text";
import { pickNeed } from "@/lib/contactNeed";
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
      <section className="flex flex-col gap-7 rounded-[36px] bg-card px-[22px] py-7 md:px-[clamp(24px,4.5vw,64px)] md:py-[clamp(32px,5vw,72px)]">
        <p className="text-base leading-[1.3] text-muted-foreground">{c.name}</p>
        <h1 className="brand-display max-w-[1080px] text-balance text-[40px] leading-[0.98] md:text-[clamp(44px,5.6vw,80px)]">
          {c.headline}
        </h1>
        <p className="max-w-[760px] text-xl leading-normal text-muted-foreground">{c.intro}</p>
        <div data-cta="agencies_top" className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <SectionLink
            to="/#contact"
            onClick={() => pickNeed("agency")}
            className={`brand-cta ${focusRing}`}
          >
            {t.cta}
            <ArrowRight aria-hidden className="h-5 w-5" />
          </SectionLink>
          <a
            href="#case"
            className={`brand-link inline-flex min-h-11 items-center text-[17px] ${focusRing}`}
          >
            {t.service.seeCase}
          </a>
        </div>
      </section>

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
      <Closing kind="service" onContact={() => pickNeed("agency")} />
    </PageLayout>
  );
}
