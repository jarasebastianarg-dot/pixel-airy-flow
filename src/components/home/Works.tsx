import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { LocalLink } from "@/components/LocalLink";
import { NoBreak } from "@/components/site/NoBreak";
import { focusRing } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Dict } from "@/i18n/dictionary";
import { getCase, type CaseStudy } from "@/lib/caseStudies";

type Kind = Exclude<keyof Dict["works"]["filters"], "all">;

/**
 * Order on the home. It starts with the project closest to what the site sells, a brand and its
 * store, and alternates wide and narrow photos (src/styles/home.css).
 */
const works: { slug: CaseStudy["slug"]; kinds: Kind[]; more: string; cover?: string }[] = [
  { slug: "paw-royalty", kinds: ["brand", "store", "campaigns"], more: "more-paw-royalty" },
  { slug: "xtendo-global", kinds: ["brand", "campaigns"], more: "more-xtendo" },
  { slug: "build", kinds: ["brand"], more: "more-build" },
  { slug: "b-way", kinds: ["packaging", "store"], more: "more-b-way" },
  { slug: "folkways", kinds: ["store", "campaigns"], more: "more-folkways" },
  {
    slug: "elevate-local",
    kinds: ["brand"],
    more: "more-elevate-local",
    // The cover of the case is very wide, and the narrow card would cut the logo
    cover: "/work/home/elevate-local.webp",
  },
];

/** The case studies, which visitors can narrow down to what they need */
export function Works() {
  const { t } = useLanguage();
  const [kind, setKind] = useState<Kind | "all">("all");
  const w = t.works;
  const shown = works.filter((work) => kind === "all" || work.kinds.includes(kind));

  return (
    <section id="works" className="flex scroll-mt-20 flex-col gap-7 pt-10 md:gap-9 md:pt-20">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 px-2">
        <div className="flex flex-col gap-4">
          <h2 className="brand-display text-[clamp(56px,7vw,96px)] leading-[0.9] tracking-[-0.055em]">
            {w.heading}
          </h2>
          <p className="text-[17px] text-muted-foreground">{w.intro}</p>
        </div>
        <div role="group" aria-label={w.filterLabel} className="flex flex-wrap gap-2">
          {(Object.keys(w.filters) as (Kind | "all")[]).map((option) => (
            <button
              key={option}
              type="button"
              className="filter"
              aria-pressed={kind === option}
              onClick={() => setKind(option)}
            >
              {w.filters[option]}
            </button>
          ))}
        </div>
      </div>

      <div className="works" data-all={kind === "all" || undefined}>
        {shown.map(({ slug, more, cover }) => {
          const study = getCase(slug);
          const copy = w.items[slug];
          return (
            <LocalLink key={slug} to={study.href} className={`group work ${focusRing}`}>
              <span className="work-shot">
                <img
                  src={cover ?? study.cover}
                  alt={study.client}
                  width={1600}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="work-main bg-card"
                />
                <img
                  src={`/work/home/${more}.webp`}
                  alt=""
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="work-more"
                />
                <span aria-hidden className="work-go">
                  <ArrowRight />
                </span>
              </span>
              <div className="flex flex-col gap-2 px-2">
                <p className="flex justify-between gap-3 text-[15px] text-muted-foreground">
                  <span className="whitespace-nowrap">{study.client}</span>
                  <span className="text-right">{copy.disciplines}</span>
                </p>
                <h3 className="brand-display text-balance text-[clamp(24px,2.2vw,32px)] leading-[1.1] tracking-[-0.03em] transition-colors group-hover:text-accent-1">
                  <NoBreak>{copy.headline}</NoBreak>
                </h3>
                <p className="grid grid-cols-[6px_1fr] gap-x-3.5 pt-1 text-[17px] leading-[1.45] text-muted-foreground">
                  <span aria-hidden className="slant ml-0.5 mt-[3px] h-[18px] w-1.5" />
                  {copy.result}
                </p>
              </div>
            </LocalLink>
          );
        })}
      </div>
    </section>
  );
}
