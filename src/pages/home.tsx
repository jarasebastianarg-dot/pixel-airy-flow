import { useState } from "react";
import { ArrowRight, Check, Linkedin, Mail } from "lucide-react";
import { LocalLink } from "@/components/LocalLink";
import { Faq } from "@/components/page/Faq";
import { HeroPanels } from "@/components/home/HeroPanels";
import { Works } from "@/components/home/Works";
import { Arrow } from "@/components/site/Arrow";
import { ContactForm, type Need } from "@/components/site/ContactForm";
import { SectionLink } from "@/components/site/SectionLink";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { focusRing } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";
import { dictionary, type Lang } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/locale";
import { caseStudies, type CaseStudy } from "@/lib/caseStudies";
import { takeNeed } from "@/lib/contactNeed";
import { CV } from "@/lib/cv";
import {
  EMAIL,
  LINKEDIN,
  absoluteUrl,
  jsonLd,
  pageMeta,
  personSchema,
  serviceSchema,
  websiteSchema,
} from "@/lib/seo";
import { services } from "@/lib/services";

const homeCopy = {
  en: {
    title: "Freelance Brand & Shopify Designer | Sebastián Jara",
    description:
      "I design your brand identity and packaging, and build the Shopify store or landing page that sells it. One person from logo to launch. Remote, EN and ES.",
    social: "Sebastián Jara | Brand identity, packaging and Shopify stores",
    imageAlt: "Sebastián Jara, brand and design strategist",
  },
  es: {
    title: "Diseñador de marca y Shopify freelance | Sebastián Jara",
    description:
      "Diseño la identidad y el packaging de tu marca, y armo la tienda Shopify o la landing que la vende. Una sola persona, del logo a la web. Buenos Aires, remoto.",
    social: "Sebastián Jara | Identidad, packaging y tiendas Shopify",
    imageAlt: "Sebastián Jara, estratega de marca y diseño",
  },
};

/** <head> for the home page in one language (used by / and /es) */
export function homeHead(lang: Lang) {
  const c = homeCopy[lang];
  const base = pageMeta({
    title: c.title,
    description: c.description,
    path: "/",
    lang,
    type: "website",
    socialTitle: c.social,
    imageAlt: c.imageAlt,
  });
  const faq = dictionary[lang].faq.items;
  const url = absoluteUrl(localizePath("/", lang));
  return {
    ...base,
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@graph": [
          personSchema,
          serviceSchema,
          websiteSchema,
          {
            "@type": "WebPage",
            "@id": `${url}#page`,
            url,
            name: c.title,
            inLanguage: lang,
            about: { "@id": personSchema["@id"] },
            isPartOf: { "@id": websiteSchema["@id"] },
          },
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            inLanguage: lang,
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ],
      }),
    ],
  };
}

/** The three packages, each with the case study that shows it best */
const packages = [
  { id: "identity", related: "elevate-local" },
  { id: "website", related: "folkways" },
  { id: "complete", related: "paw-royalty" },
] as const satisfies { id: Need; related: CaseStudy["slug"] }[];

/** Step of "How I work" with the orange line: the signed contract */
const HIGHLIGHTED_STEP = 3;

/** Larger than the titles inside the other pages */
const sectionTitle = "brand-display text-[clamp(40px,5vw,64px)] leading-none";

export function HomePage() {
  const { lang, t } = useLanguage();
  const [need, setNeed] = useState<Need>(takeNeed);

  return (
    <div
      id="top"
      className="brand-theme min-h-screen w-full overflow-x-clip bg-background text-foreground"
    >
      <SiteHeader />

      <main className="mx-auto flex max-w-[1408px] flex-col gap-6 px-6 pt-6">
        <Hero />
        <Doors />
        <Works />
        <div className="pt-8 md:pt-16">
          <Marquee words={t.band} />
        </div>
        <Packages onPick={setNeed} />

        <section className="flex flex-col gap-10 px-2 pt-16 md:pt-28">
          <div className="flex flex-wrap items-end gap-x-20 gap-y-6">
            <h2 className={`flex-[1_1_480px] ${sectionTitle}`}>{t.process.heading}</h2>
            <p className="flex-[1_1_420px] text-lg leading-relaxed text-muted-foreground">
              {t.process.intro}
            </p>
          </div>
          <ol data-steps className="grid gap-x-7 gap-y-2 sm:grid-cols-2 lg:grid-cols-5">
            {t.process.steps.map((step, i) => (
              <li
                key={step.title}
                className={`flex flex-col gap-2 border-t-2 pb-2 pt-4 sm:gap-2.5 sm:pt-[22px] ${
                  i === HIGHLIGHTED_STEP ? "border-brand" : "border-input"
                }`}
              >
                <span className="text-[15px] text-muted-foreground">0{i + 1}</span>
                <h3 className="brand-display text-[26px] leading-[1.1] tracking-[-0.03em]">
                  {step.title}
                </h3>
                <p className="text-base leading-[1.55] text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="about"
          className="mt-16 flex md:mt-28 scroll-mt-24 flex-wrap items-end gap-x-20 gap-y-8 rounded-[36px] border border-input px-[clamp(24px,4.5vw,64px)] py-[clamp(32px,5vw,72px)]"
        >
          <h2 className={`flex-[1_1_480px] text-balance ${sectionTitle}`}>{t.about.heading}</h2>
          <div className="flex flex-[1_1_440px] flex-col gap-6">
            <p className="text-[19px] leading-relaxed text-muted-foreground">{t.about.bio}</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3.5 text-lg">
              <LocalLink to="/about" className={`tap brand-link ${focusRing}`}>
                {t.about.background}
                <Arrow />
              </LocalLink>
              <a href={CV[lang]} download className={`tap brand-link ${focusRing}`}>
                {t.about.cv}
                <Arrow>↓</Arrow>
              </a>
            </div>
          </div>
        </section>

        <section
          id="faq"
          className="flex scroll-mt-6 flex-wrap gap-x-20 gap-y-8 px-2 pb-16 pt-16 md:pb-24 md:pt-28"
        >
          <h2 className={`flex-[1_1_320px] ${sectionTitle}`}>{t.faq.heading}</h2>
          <div className="min-w-0 flex-[2_1_560px] border-t border-border max-sm:basis-full">
            <Faq items={t.faq.items} />
          </div>
        </section>

        <section
          id="contact"
          className="flex scroll-mt-24 flex-wrap gap-x-16 gap-y-12 rounded-[36px] bg-card px-[clamp(24px,4.5vw,64px)] py-[clamp(32px,5vw,72px)]"
        >
          <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-5 max-sm:basis-full">
            <h2 className="brand-display text-[clamp(48px,6vw,84px)] leading-[0.94] tracking-[-0.055em]">
              {t.contact.heading}
            </h2>
            <p className="max-w-[480px] text-xl leading-[1.55] text-muted-foreground">
              {t.contact.body}
            </p>
            <div className="mt-2 flex flex-col items-start gap-3.5 text-[19px]">
              <p className="text-[17px] text-muted-foreground">{t.contact.direct}</p>
              <a
                href={`mailto:${EMAIL}`}
                className={`tap brand-link inline-flex items-center gap-3 break-all ${focusRing}`}
              >
                <Mail aria-hidden className="h-[22px] w-[22px] shrink-0 text-brand" />
                {EMAIL}
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className={`tap brand-link inline-flex items-center gap-3 ${focusRing}`}
              >
                <Linkedin aria-hidden className="h-[22px] w-[22px] shrink-0 text-brand" />
                LinkedIn
              </a>
            </div>
            <p className="mt-auto text-[15px] text-subtle">
              {t.contact.recruiters}{" "}
              <a href={CV[lang]} download className={`tap brand-link text-foreground ${focusRing}`}>
                {t.contact.cv}
              </a>
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_520px] max-sm:basis-full">
            <ContactForm need={need} onNeedChange={setNeed} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function Hero() {
  const { t } = useLanguage();
  return (
    <section className="hero">
      <div className="hero-text flex flex-col justify-between gap-8 px-[clamp(24px,4.5vw,64px)] pb-8 pt-[clamp(28px,4.2vw,60px)] lg:pb-11">
        <div className="flex flex-col gap-5 lg:gap-7">
          <p className="text-base text-muted-foreground">{t.hero.who}</p>
          <h1 className="brand-display max-w-[8.8em] text-[clamp(40px,5.1vw,76px)] leading-[0.98]">
            {t.hero.headline}
          </h1>
          <p className="max-w-[440px] text-lg leading-normal text-muted-foreground lg:text-xl">
            {t.hero.lead}
          </p>
        </div>
        <div data-cta="hero" className="flex flex-col items-start gap-3.5">
          <SectionLink to="/#contact" className={`brand-cta ${focusRing}`}>
            {t.cta}
            <ArrowRight aria-hidden className="h-5 w-5" />
          </SectionLink>
          <SectionLink to="/#contact" className={`tap brand-link text-[17px] ${focusRing}`}>
            {t.hero.call}
          </SectionLink>
        </div>
      </div>
      <HeroPanels />
    </section>
  );
}

/** The three kinds of visitor, each with the page made for them */
function Doors() {
  const { t } = useLanguage();
  const d = t.doors;
  return (
    <section className="flex flex-col gap-6 px-2 pt-8 md:pt-10">
      <p className="max-w-[900px] text-pretty text-lg leading-relaxed text-muted-foreground">
        {t.hero.proof}
      </p>
      <nav aria-label={d.heading} className="grid md:grid-cols-3 md:gap-x-6">
        {d.items.map((item) => (
          <SectionLink
            key={item.to}
            to={item.to}
            data-cta="door"
            className={`group flex items-start justify-between gap-5 border-t border-input py-5 md:py-6 ${focusRing}`}
          >
            <span className="flex flex-col gap-2">
              <span className="brand-display text-balance text-[clamp(23px,2vw,28px)] leading-[1.12] tracking-[-0.03em] transition-colors group-hover:text-accent-1">
                {item.title}
              </span>
              <span className="text-[17px] leading-normal text-muted-foreground">{item.text}</span>
            </span>
            <ArrowRight
              aria-hidden
              className="mt-1 h-6 w-6 shrink-0 text-accent-1 transition-transform group-hover:translate-x-1"
            />
          </SectionLink>
        ))}
      </nav>
    </section>
  );
}

/** Orange band with what Sebastián does. Decorative: the same words are in the hero and the packages. */
function Marquee({ words }: { words: string[] }) {
  // Two identical halves, so the loop has no visible jump
  const half = [...words, ...words];
  return (
    <div
      aria-hidden
      className="brand-display overflow-hidden rounded-[36px] bg-brand text-[clamp(32px,4vw,56px)] leading-none text-ink"
    >
      <div className="brand-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 whitespace-nowrap py-[30px] pr-8">
            {half.map((word, i) => (
              <span key={i} className="flex items-center gap-8">
                {word}
                <span className="slant h-[0.74em] w-[13px] shrink-0 bg-ink" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Packages({ onPick }: { onPick: (need: Need) => void }) {
  const { t } = useLanguage();
  const p = t.packages;
  return (
    <section id="services" className="flex scroll-mt-6 flex-col gap-10 px-2 pt-16 md:pt-28">
      <div className="flex flex-wrap items-end gap-x-20 gap-y-6">
        <h2 className={`flex-[1_1_520px] ${sectionTitle}`}>{p.heading}</h2>
        <p className="flex-[1_1_380px] text-[17px] leading-relaxed text-muted-foreground">
          {p.intro}
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {packages.map(({ id, related }) => {
          const item = p.items[id];
          const relatedCase = caseStudies.find((c) => c.slug === related)!;
          return (
            <article
              key={id}
              className={`flex flex-col gap-[18px] rounded-[28px] border border-input p-8 text-foreground ${
                id === "complete" ? "brand-dark bg-background" : "bg-card"
              }`}
            >
              <div className="flex min-h-7 items-center justify-between gap-3">
                <h3 className="brand-display text-[26px] leading-[1.1] tracking-[-0.03em]">
                  {item.title}
                </h3>
                {item.tag ? (
                  <span className="whitespace-nowrap rounded-lg bg-brand px-2.5 py-[5px] text-[13px] font-semibold text-ink">
                    {item.tag}
                  </span>
                ) : null}
              </div>
              <p className="text-[15px] leading-[1.55] text-foreground/80">{item.desc}</p>
              <p className="flex flex-wrap items-baseline gap-2">
                <span className="text-[15px] text-foreground/75">{p.from}</span>
                <span className="brand-display text-[44px] leading-none">{item.price}</span>
              </p>
              <ul className="flex flex-1 flex-col gap-2.5 border-t border-input pt-[18px]">
                {item.includes.map((line) => (
                  <li key={line} className="flex gap-3 text-[15px] leading-[1.45]">
                    <Check aria-hidden className="mt-[3px] h-4 w-4 shrink-0 text-brand" />
                    {line}
                  </li>
                ))}
              </ul>
              <p className="flex flex-col gap-1 text-[15px] text-foreground/80">
                <span>{item.time}</span>
                <span>{item.revisions}</span>
              </p>
              <p className="border-t border-input pt-4 text-[15px] leading-normal text-foreground/90">
                {p.relatedCase}{" "}
                <LocalLink
                  to={relatedCase.href}
                  className={`tap text-foreground underline underline-offset-4 ${focusRing}`}
                >
                  {relatedCase.client}
                </LocalLink>
              </p>
              <SectionLink
                to="/#contact"
                data-cta={`package_${id}`}
                onClick={() => onPick(id)}
                className={`inline-flex min-h-11 items-center gap-1.5 self-start font-semibold underline decoration-brand underline-offset-[6px] ${focusRing}`}
              >
                {item.ask}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </SectionLink>
            </article>
          );
        })}
      </div>

      <div className="flex flex-col gap-5 text-[15px] leading-relaxed text-muted-foreground">
        <p>{p.note}</p>
        <p className="flex flex-wrap gap-x-5 gap-y-5">
          {p.detail}
          {services.map((s) => (
            <LocalLink
              key={s.slug}
              to={`/services/${s.slug}`}
              className={`tap brand-link text-foreground ${focusRing}`}
            >
              {p.detailLinks[s.slug]}
            </LocalLink>
          ))}
        </p>
      </div>
    </section>
  );
}
