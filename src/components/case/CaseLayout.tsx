import type { ReactNode } from "react";
import { LocalLink } from "@/components/LocalLink";
import { Closing, type ClosingService } from "@/components/page/Closing";
import { PageLayout } from "@/components/page/PageLayout";
import { Arrow } from "@/components/site/Arrow";
import { NoBreak } from "@/components/site/NoBreak";
import { SectionLink } from "@/components/site/SectionLink";
import { focusRing, sectionTitle } from "@/components/site/styles";
import type { CaseContent } from "@/content/cases/types";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocalized, type Localized } from "@/i18n/text";
import { getCase, nextCase, type CaseStudy } from "@/lib/caseStudies";

type Props = {
  slug: CaseStudy["slug"];
  content: CaseContent;
  /** Service the closing block leads to */
  service: ClosingService;
  /** Larger version of the cover for sharp screens */
  coverSrcSet?: string;
  coverClassName?: string;
  /** Replaces the photo on top (Build has its logo drawn over it) */
  cover?: ReactNode;
  children: ReactNode;
};

/** The frame of every case study: cover, intro, summary, its own chapters, before / now and what comes next */
export function CaseLayout({
  slug,
  content,
  service,
  coverSrcSet,
  coverClassName = "max-h-[660px]",
  cover,
  children,
}: Props) {
  const { lang, t } = useLanguage();
  const c = useLocalized(content);
  const work = getCase(slug);

  return (
    <PageLayout backTo="/#works">
      <header className="photo-cut mt-2 rounded-[36px] bg-ink [--cut-panel:var(--ink)]">
        {cover ?? (
          <img
            src={work.cover}
            srcSet={coverSrcSet}
            sizes="(min-width: 1408px) 1360px, 100vw"
            alt={c.coverAlt}
            width={1600}
            height={900}
            fetchPriority="high"
            className={`aspect-video w-full object-cover ${coverClassName}`}
          />
        )}
      </header>

      <section className="flex flex-wrap items-start gap-x-20 gap-y-8 px-2 pb-2 pt-8 md:pt-14">
        <div className="flex min-w-0 flex-[1.25_1_520px] flex-col gap-[22px] max-sm:basis-full">
          <p className="text-base tracking-[-0.01em] text-muted-foreground">{c.eyebrow}</p>
          <h1 className="brand-display text-balance text-[clamp(38px,5vw,72px)] leading-[0.98] tracking-[-0.05em]">
            <NoBreak>{work.title[lang]}</NoBreak>
          </h1>
        </div>
        <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-6 max-sm:basis-full md:pt-[34px]">
          <p className="text-lg leading-[1.6] text-muted-foreground">
            <NoBreak>{c.intro}</NoBreak>
          </p>
          <SectionLink
            to="/#contact"
            data-cta="case_intro"
            className={`tap brand-link self-start text-lg ${focusRing}`}
          >
            {t.case.early}
            <Arrow />
          </SectionLink>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-[18px] border-t border-border pt-5 [&_dd]:mt-1.5 [&_dd]:text-[15px] [&_dd]:font-medium [&_dd]:leading-[1.45] [&_dt]:text-sm [&_dt]:text-muted-foreground">
            <div>
              <dt>{t.case.role}</dt>
              <dd>{c.role}</dd>
            </div>
            <div>
              <dt>{t.case.year}</dt>
              <dd>{work.year}</dd>
            </div>
            <div className="col-span-2">
              <dt>{t.case.scope}</dt>
              <dd>{c.scope}</dd>
            </div>
          </dl>
        </div>
      </section>

      <Summary content={c.summary} />
      <Decisions list={c.decisions} />
      {children}
      <Changes content={c.changes} />
      <div className="mt-10">
        <Closing kind="case" service={service} />
      </div>
      <NextCase slug={slug} />
    </PageLayout>
  );
}

/** Starting point, contribution and result. The slanted bar of the logo opens the result (see pages.css). */
function Summary({ content: c }: { content: Localized<CaseContent["summary"]> }) {
  const { t } = useLanguage();
  return (
    <section className="summary">
      <div className="summary-work">
        <div className="text-muted-foreground">
          <h2>{t.case.start}</h2>
          <p>{c.start}</p>
        </div>
        <div>
          <h2 className="text-muted-foreground">{t.case.contribution}</h2>
          <p>{c.contribution}</p>
        </div>
      </div>
      <div className="summary-result">
        <h2>{t.case.result}</h2>
        <div>
          <p className="summary-headline">
            <NoBreak>{c.result}</NoBreak>
          </p>
          <p className="summary-detail">{c.detail}</p>
        </div>
      </div>
    </section>
  );
}

/** The thinking behind the work, which the finished pieces cannot show on their own */
function Decisions({ list }: { list: Localized<CaseContent["decisions"]> }) {
  const { t } = useLanguage();
  return (
    <section className="flex flex-col gap-7 px-2 pt-14 md:gap-9 md:pt-20">
      <h2 className={sectionTitle}>{t.case.decisions}</h2>
      <ol className="grid gap-x-10 md:grid-cols-3">
        {list.map((d) => (
          <li
            key={d.title}
            className="grid grid-cols-[14px_1fr] gap-x-4 border-t border-input py-6 md:pb-2"
          >
            <span aria-hidden className="slant ml-1 mt-[5px] h-5 w-[7px]" />
            <div className="flex flex-col gap-2.5">
              <h3 className="brand-display text-balance text-2xl leading-[1.15] tracking-[-0.03em]">
                {d.title}
              </h3>
              <p className="text-[17px] leading-[1.55] text-muted-foreground">{d.why}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** What was there before and what there is now */
function Changes({ content: c }: { content: Localized<CaseContent["changes"]> }) {
  const { t } = useLanguage();
  return (
    <section className="changes">
      <h2>
        <NoBreak>{c.title}</NoBreak>
      </h2>
      <div className="mt-[30px] md:mt-14">
        <div className="changes-row changes-head" aria-hidden="true">
          <span />
          <span>{t.case.before}</span>
          <span />
          <span>{t.case.now}</span>
        </div>
        {c.rows.map((row) => (
          <div key={row.label} className="changes-row">
            <h3 className="changes-label">{row.label}</h3>
            <p className="changes-before">
              <span className="md:sr-only">{t.case.before}: </span>
              {row.before}
            </p>
            <span aria-hidden="true" className="changes-bar slant" />
            <p className="changes-now">
              <span className="sr-only">{t.case.now}: </span>
              {row.now}
            </p>
          </div>
        ))}
      </div>
      {c.note ? <p className="changes-note">{c.note}</p> : null}
    </section>
  );
}

function NextCase({ slug }: { slug: CaseStudy["slug"] }) {
  const { lang, t } = useLanguage();
  const next = nextCase(slug);
  return (
    <LocalLink
      to={next.href}
      className={`group mt-12 flex flex-wrap items-stretch overflow-hidden rounded-[36px] bg-card ${focusRing}`}
    >
      <div className="flex min-w-0 flex-[1_1_420px] flex-col justify-between gap-8 p-[clamp(28px,4.5vw,56px)] max-sm:basis-full">
        <p className="text-sm text-muted-foreground">{t.case.next}</p>
        <h2 className="brand-display text-[clamp(40px,5vw,72px)] leading-[0.95] tracking-[-0.05em] transition-colors group-hover:text-accent-1">
          {next.client}
          <Arrow />
        </h2>
        <p className="text-base leading-normal text-muted-foreground">
          <NoBreak>{next.title[lang]}</NoBreak>
        </p>
      </div>
      <img
        src={next.cover}
        alt={next.client}
        width={1600}
        height={1000}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full min-w-0 flex-[1_1_420px] object-cover max-sm:basis-full md:aspect-auto md:min-h-80"
      />
    </LocalLink>
  );
}
