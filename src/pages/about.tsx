import { LocalLink } from "@/components/LocalLink";
import { Closing } from "@/components/page/Closing";
import { PageLayout } from "@/components/page/PageLayout";
import { Arrow } from "@/components/site/Arrow";
import { NoBreak } from "@/components/site/NoBreak";
import { focusRing, sectionTitle } from "@/components/site/styles";
import { about } from "@/content/about";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocalized } from "@/i18n/text";
import { caseStudies } from "@/lib/caseStudies";
import { pickNeed } from "@/lib/contactNeed";
import { CV } from "@/lib/cv";
import { LINKEDIN } from "@/lib/seo";

const link = `brand-link inline-flex min-h-11 items-center text-xl font-medium ${focusRing}`;

export function AboutPage() {
  const { lang } = useLanguage();
  const c = useLocalized(about);

  return (
    <PageLayout backTo="/">
      <section className="mt-2 flex flex-col overflow-hidden rounded-[36px] bg-card lg:flex-row">
        <div className="flex min-w-0 flex-[1.35] flex-col justify-center gap-7 p-[clamp(28px,5vw,72px)]">
          <p className="text-lg leading-[1.4] text-muted-foreground">{c.label}</p>
          <h1 className="brand-display text-balance text-[clamp(42px,5.2vw,74px)] leading-[0.98] tracking-[-0.05em]">
            {c.title}
          </h1>
          <p className="max-w-[620px] text-xl leading-[1.55] text-muted-foreground">
            <NoBreak>{c.lead}</NoBreak>
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <a href={CV[lang]} download className={link}>
              {c.cv}
              <Arrow>↓</Arrow>
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={link}>
              LinkedIn
              <Arrow>↗</Arrow>
            </a>
          </div>
        </div>
        <div className="photo-cut h-[560px] min-w-0 lg:h-auto lg:flex-1">
          <img
            src="/media/portrait-1200.webp"
            srcSet="/media/portrait-800.webp 800w, /media/portrait-1200.webp 1200w"
            sizes="(min-width: 1024px) 720px, 100vw"
            alt={c.portraitAlt}
            width={1200}
            height={1200}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        </div>
      </section>

      <section className="path">
        <ol>
          {c.path.map((step) => (
            <li key={step.when}>
              <p className="path-when">
                <span aria-hidden className="slant h-[0.8em] w-[0.32em]" />
                {step.when}
              </p>
              <h2>{step.role}</h2>
              <p className="path-where">
                <NoBreak>{step.where}</NoBreak>
              </p>
              <p className="path-text">{step.text}</p>
            </li>
          ))}
        </ol>
        <dl>
          {c.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-col gap-7 pt-14 md:pt-20">
        <h2 className={`px-2 ${sectionTitle}`}>{c.start.title}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {c.start.list.map((s) => (
            <LocalLink
              key={s.to}
              to={s.to}
              className={`group flex overflow-hidden rounded-[28px] bg-card max-md:items-stretch md:flex-col ${focusRing}`}
            >
              <img
                src={caseStudies.find((study) => study.href === s.to)!.cover}
                alt=""
                width={1600}
                height={1000}
                loading="lazy"
                decoding="async"
                className="m-4 mr-0 aspect-[4/3] w-[36%] shrink-0 self-start rounded-xl object-cover md:m-0 md:w-full md:rounded-none"
              />
              <div className="flex flex-col gap-1.5 p-5 md:p-7">
                <p className="text-[15px] text-muted-foreground">{s.need}</p>
                <h3 className="brand-display text-[26px] leading-[1.12] tracking-[-0.03em] transition-colors group-hover:text-accent-1">
                  {s.client}
                  <Arrow />
                </h3>
                <p className="text-[17px] leading-[1.5] text-muted-foreground">{s.text}</p>
              </div>
            </LocalLink>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-9 pt-16 md:pt-[88px]">
        <h2 className={`px-2 ${sectionTitle}`}>{c.skills.title}</h2>
        <ul className="skills">
          {c.skills.list.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <ul aria-label={c.skills.tools}>
                {s.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-9 pt-16 md:pt-[72px]">
        <h2 className={`px-2 ${sectionTitle}`}>{c.experience.title}</h2>
        <ol>
          {c.experience.jobs.map((job) => (
            <li key={job.period} className="job">
              <p className="job-period">{job.period}</p>
              <div className="flex flex-col items-start gap-3">
                <h3>{job.role}</h3>
                <p className="text-lg font-medium">{job.company}</p>
                {/* The first point is what mattered most in that job */}
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {"to" in job && job.to ? (
                  <LocalLink
                    to={job.to}
                    className={`brand-link inline-flex min-h-11 items-center self-start text-[17px] ${focusRing}`}
                  >
                    {job.link}
                    <Arrow />
                  </LocalLink>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-8 pt-16 md:pt-[64px]">
        <h2 className={`px-2 ${sectionTitle}`}>{c.team.title}</h2>
        <div className="grid gap-x-8 gap-y-9 lg:grid-cols-3">
          {c.team.list.map((h) => (
            <div key={h.title} className="flex flex-col gap-3 border-t border-input px-2 pt-6">
              <h3 className="brand-display text-[clamp(24px,2vw,28px)] leading-[1.12] tracking-[-0.03em]">
                {h.title}
              </h3>
              <p className="text-[17px] leading-[1.6] text-muted-foreground">
                <NoBreak>{h.text}</NoBreak>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-[18px] rounded-[28px] bg-card p-8">
          <h2 className="brand-display text-[30px] leading-[1.15] tracking-[-0.03em]">
            {c.education.title}
          </h2>
          <ul className="flex flex-col gap-[18px]">
            {c.education.list.map((e) => (
              <li key={e.name} className="flex flex-col gap-1 border-t border-border pt-3.5">
                <p className="text-lg font-medium leading-snug">{e.name}</p>
                <p className="text-[15px] text-muted-foreground">{e.place}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-between gap-7 rounded-[28px] bg-foreground p-[clamp(28px,3.5vw,48px)] text-background">
          <div className="flex flex-col gap-3.5">
            <h2 className={sectionTitle}>{c.fullCv.title}</h2>
            <p className="text-lg leading-[1.55]">{c.fullCv.text}</p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <a href={CV.es} download className={link}>
              {c.fullCv.spanish}
              <Arrow>↓</Arrow>
            </a>
            <a href={CV.en} download className={link}>
              {c.fullCv.english}
              <Arrow>↓</Arrow>
            </a>
          </div>
        </div>
      </section>

      <div className="mt-12">
        <Closing kind="about" onContact={() => pickNeed("role")} />
      </div>
    </PageLayout>
  );
}
