import { useParams } from "@tanstack/react-router";
import { CaseCards } from "@/components/page/CaseCards";
import { Checklist } from "@/components/page/Checklist";
import { Closing } from "@/components/page/Closing";
import { FaqSection } from "@/components/page/Faq";
import { FeaturedCase } from "@/components/page/FeaturedCase";
import { PageHero } from "@/components/page/PageHero";
import { PageLayout } from "@/components/page/PageLayout";
import { Topics } from "@/components/page/Topics";
import { SectionLink } from "@/components/site/SectionLink";
import { focusRing, sectionTitle } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Lang } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/locale";
import { getService } from "@/lib/services";
import { absoluteUrl, jsonLd, pageMeta, personSchema } from "@/lib/seo";

/** <head> for a service page in one language */
export function serviceHead(slug: string, lang: Lang) {
  const s = getService(slug);
  if (!s) return {};
  const c = s[lang];
  const path = `/services/${s.slug}`;
  const url = absoluteUrl(localizePath(path, lang));
  const home = absoluteUrl(localizePath("/", lang));
  return {
    ...pageMeta({
      title: c.title,
      description: c.description,
      path,
      lang,
      image: s.ogImage,
      socialTitle: `${c.name} | Sebastián Jara`,
      imageAlt: lang === "es" ? `${c.name}, por Sebastián Jara` : `${c.name} by Sebastián Jara`,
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
            inLanguage: lang,
            serviceType: s.serviceType,
            description: c.description,
            provider: { "@id": personSchema["@id"] },
            areaServed: ["Argentina", "United States", "Latin America", "Europe"],
            availableLanguage: ["English", "Spanish"],
            ...(s.fixedPrice === false
              ? null
              : {
                  offers: {
                    "@type": "Offer",
                    priceSpecification: {
                      "@type": "PriceSpecification",
                      minPrice: Number(s.en.price.amount.replace(/\D/g, "")),
                      priceCurrency: "USD",
                    },
                  },
                }),
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: c.name,
              itemListElement: c.deliverables.map((d) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: d },
              })),
            },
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
              {
                "@type": "ListItem",
                position: 2,
                name: lang === "es" ? "Servicios" : "Services",
                item: `${home}#services`,
              },
              { "@type": "ListItem", position: 3, name: c.name, item: url },
            ],
          },
          personSchema,
        ],
      }),
    ],
  };
}

export function ServicePage() {
  const { slug } = useParams({ strict: false });
  const { lang, t } = useLanguage();
  const service = getService(slug ?? "");
  if (!service) return null;
  const c = service[lang];
  const u = t.service;

  return (
    <PageLayout backTo="/#services">
      <PageHero
        label={u.label}
        title={c.headline}
        intro={c.intro}
        cta="service_top"
        need={service.need}
        seeCase
        picture={service.picture}
      >
        <div className="flex flex-wrap items-center gap-2 border-t border-border pt-5">
          <h2 className="mr-1 text-sm text-muted-foreground">{u.tools}</h2>
          <ul className="flex flex-wrap gap-2">
            {service.tools.map((tool) => (
              <li key={tool} className="rounded-full border border-input px-3 py-1.5 text-[13px]">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </PageHero>

      <dl className="grid gap-x-8 gap-y-2 px-2 pt-2 md:grid-cols-3">
        {[
          [service.fixedPrice === false ? u.price : u.from, c.price.amount],
          [u.time, c.price.time],
          [u.revisions, c.price.revisions],
        ].map(([label, value], i) => (
          <div
            key={label}
            className={`flex flex-col gap-2 border-t-2 pb-2 pt-[22px] ${i === 0 ? "border-brand" : "border-input"}`}
          >
            <dt className="text-[15px] text-muted-foreground">{label}</dt>
            <dd
              className={`brand-display ${i === 0 ? "text-[44px] leading-none" : "text-[28px] leading-[1.15] tracking-[-0.03em]"}`}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="px-2 text-[15px] leading-[1.6] text-muted-foreground">
        {u.note}{" "}
        <SectionLink to="/#services" className={`tap brand-link text-foreground ${focusRing}`}>
          {u.allPackages}
        </SectionLink>
      </p>

      <FeaturedCase slug={service.featured} copy={c.featured} image={service.featuredImage} />

      <section className="flex flex-col gap-7 px-2 pb-2 pt-14">
        <h2 className={sectionTitle}>{u.forWho}</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {c.forWho.map((who) => (
            <li
              key={who}
              className="text-balance border-t-2 border-input pr-1 pt-5 text-[22px] leading-[1.3] tracking-[-0.02em]"
            >
              {who}
            </li>
          ))}
        </ul>
      </section>

      <Checklist title={u.includes} items={c.deliverables} />
      <CaseCards slugs={service.related} />

      <section className="flex flex-col gap-8 px-2 py-8">
        <h2 className={sectionTitle}>{t.process.heading}</h2>
        <ol className="grid gap-x-7 gap-y-2 sm:grid-cols-2 lg:grid-cols-5">
          {t.process.steps.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col gap-2.5 border-t-2 border-input pb-2 pt-[22px]"
            >
              <span className="text-[15px] text-muted-foreground">0{i + 1}</span>
              <h3 className="brand-display text-2xl leading-[1.1] tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="text-base leading-[1.55] text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <FaqSection title={u.faq} items={c.faq} />
      <Topics service={service.slug} />
      <Closing kind="service" need={service.need} />
    </PageLayout>
  );
}
