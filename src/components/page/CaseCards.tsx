import { LocalLink } from "@/components/LocalLink";
import { Arrow } from "@/components/site/Arrow";
import { NoBreak } from "@/components/site/NoBreak";
import { focusRing, sectionTitle } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";
import { getCase, type CaseStudy } from "@/lib/caseStudies";

/** "Other cases" of a service or a topic, two side by side */
export function CaseCards({ slugs }: { slugs: CaseStudy["slug"][] }) {
  const { lang, t } = useLanguage();
  if (!slugs.length) return null;
  return (
    <section className="flex flex-col gap-6 pb-8 pt-14">
      <h2 className={`px-2 ${sectionTitle}`}>{t.service.otherCases}</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {slugs.map(getCase).map((c) => (
          <LocalLink
            key={c.slug}
            to={c.href}
            className={`group flex flex-col gap-3 rounded-3xl ${focusRing}`}
          >
            <img
              src={c.cover}
              alt={c.client}
              width={1600}
              height={1000}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full rounded-3xl bg-card object-cover"
            />
            <div className="flex flex-col gap-1 px-1.5">
              <p className="text-[13px] text-muted-foreground">
                {c.client} ·{" "}
                <span className="text-foreground">
                  {t.service.viewCase}
                  <Arrow />
                </span>
              </p>
              <h3 className="brand-display text-balance text-[21px] leading-[1.2] tracking-[-0.02em] transition-colors group-hover:text-accent-1">
                <NoBreak>{c.title[lang]}</NoBreak>
              </h3>
            </div>
          </LocalLink>
        ))}
      </div>
    </section>
  );
}
