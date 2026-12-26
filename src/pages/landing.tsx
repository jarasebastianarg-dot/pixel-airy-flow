import { useParams } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CaseCards } from "@/components/page/CaseCards";
import { Checklist } from "@/components/page/Checklist";
import { Closing } from "@/components/page/Closing";
import { FaqSection } from "@/components/page/Faq";
import { FeaturedCase } from "@/components/page/FeaturedCase";
import { PageLayout } from "@/components/page/PageLayout";
import { SectionLink } from "@/components/site/SectionLink";
import { focusRing, sectionTitle } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Lang } from "@/i18n/dictionary";
import { landingByPath, type Landing } from "@/lib/landings";
import { getService } from "@/lib/services";
import { absoluteUrl, jsonLd, pageMeta, personSchema } from "@/lib/seo";

/** Finds the landing for a route param in one language ("b2b-branding" + en) */
export function findLanding(param: string, lang: Lang): Landing | undefined {
  const path = lang === "es" ? `/es/${param}` : `/${param}`;
  const l = landingByPath(path);
  return l && l[lang].path === path ? l : undefined;
}

/** <head> for a keyword landing page in one language */
export function landingHead(param: string, lang: Lang) {
  const l = findLanding(param, lang);
  if (!l) return {};
  const c = l[lang];
  const url = absoluteUrl(c.path);
  const home = absoluteUrl(lang === "es" ? "/es" : "/");
  return {
    ...pageMeta({
      title: c.title,
      description: c.description,
      path: l.en.path,
      lang,
      socialTitle: c.headline,
      imageAlt:
        lang === "es" ? `${c.keyword}, por Sebastián Jara` : `${c.keyword} by Sebastián Jara`,
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service",
            "@id": `${url}#service`,
            url,
            name: c.keyword,
            description: c.description,
            inLanguage: lang,
            provider: { "@id": personSchema["@id"] },
            areaServed: ["Argentina", "United States", "Latin America", "Europe"],
            availableLanguage: ["English", "Spanish"],
          },
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            inLanguage: lang,
            mainEntity: c.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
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
              { "@type": "ListItem", position: 2, name: c.keyword, item: url },
            ],
          },
          personSchema,
        ],
      }),
    ],
  };
}

export function LandingPage() {
  const { landing: param } = useParams({ strict: false });
  const { lang, t } = useLanguage();
  const landing = findLanding(param ?? "", lang);
  if (!landing) return null;
  const c = landing[lang];
  const u = t.service;

  return (
    <PageLayout backTo="/#services">
      <section className="flex flex-col gap-7 rounded-[36px] bg-card px-[22px] py-7 md:px-[clamp(24px,4.5vw,64px)] md:py-[clamp(32px,5vw,72px)]">
        <p className="text-base leading-[1.3] text-muted-foreground first-letter:uppercase">
          {c.keyword}
        </p>
        <h1 className="brand-display max-w-[1080px] text-balance text-[40px] leading-[0.98] md:text-[clamp(44px,5.6vw,80px)]">
          {c.headline}
        </h1>
        <div data-cta="topic_top">
          <SectionLink to="/#contact" className={`brand-cta ${focusRing}`}>
            {t.cta}
            <ArrowRight aria-hidden className="h-5 w-5" />
          </SectionLink>
        </div>
      </section>

      <section className="flex flex-wrap gap-x-20 gap-y-8 px-2 pb-2 pt-14">
        <h2 className={`min-w-0 flex-[1_1_320px] max-sm:basis-full ${sectionTitle}`}>
          {u.shortAnswer}
        </h2>
        <p className="min-w-0 flex-[2_1_560px] text-[clamp(22px,2.4vw,30px)] leading-[1.35] tracking-[-0.02em] max-sm:basis-full">
          {c.answer}
        </p>
      </section>

      <FeaturedCase
        slug={landing.featured}
        copy={c.featured}
        service={getService(landing.service)}
      />
      <Checklist title={u.whatIDo} items={c.points} />
      <CaseCards slugs={landing.related} />
      <FaqSection title={u.faq} items={c.faq} />
      <Closing kind="service" />
    </PageLayout>
  );
}
