import { LocalLink } from "@/components/LocalLink";
import { Arrow } from "@/components/site/Arrow";
import { NoBreak } from "@/components/site/NoBreak";
import { focusRing } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";
import { withPhoneVersion } from "@/lib/images";
import { getCase, squareCover, type CaseStudy } from "@/lib/caseStudies";
import type { FeaturedCopy, Service } from "@/lib/services";

type Props = {
  slug: CaseStudy["slug"];
  copy: FeaturedCopy;
  /** Photo to use instead of the cover of the case. It shows from the top. */
  image?: string;
  /** Topic pages also link to the service behind the topic */
  service?: Service;
};

/** The case that proves a service or a topic: photo, starting point, contribution and result */
export function FeaturedCase({ slug, copy, image, service }: Props) {
  const { lang, t } = useLanguage();
  const work = getCase(slug);
  const cover = squareCover(work);
  const rows = [
    [t.case.start, copy.start],
    [t.case.contribution, copy.contribution],
    [t.case.result, copy.result],
  ];
  const link = `inline-flex min-h-11 items-center underline underline-offset-[7px] ${focusRing}`;
  return (
    <section
      id="case"
      className="mt-6 grid scroll-mt-24 overflow-hidden rounded-[26px] bg-foreground text-background md:mt-8 md:grid-cols-[1.05fr_1fr] md:rounded-[36px]"
    >
      <LocalLink
        to={work.href}
        aria-label={work.client}
        className="relative block overflow-hidden max-md:aspect-[16/11]"
      >
        <img
          src={image ?? cover.src}
          srcSet={image ? undefined : withPhoneVersion(cover.src, cover.width)}
          sizes="(min-width: 768px) 50vw, 100vw"
          alt={copy.title}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover ${image ? "object-top" : ""}`}
        />
      </LocalLink>
      <div className="flex flex-col gap-5 px-[22px] pb-6 pt-[26px] md:gap-7 md:p-[clamp(28px,3.6vw,52px)]">
        <p className="flex items-center gap-3.5 text-[17px] font-medium tracking-[-0.01em]">
          <span aria-hidden className="slant h-[30px] w-[9px]" />
          {t.service.relatedCase}: {work.client}
        </p>
        <h2 className="brand-display text-balance text-[clamp(28px,2.7vw,40px)] leading-[1.06]">
          <NoBreak>{copy.title}</NoBreak>
        </h2>
        <dl>
          {rows.map(([label, text]) => (
            <div
              key={label}
              className="grid gap-x-5 gap-y-1 border-t border-inverse-border py-3.5 text-[17px] leading-[1.45] last:font-medium md:grid-cols-[130px_1fr] md:py-4"
            >
              <dt className="font-normal text-inverse-muted">{label}</dt>
              <dd>
                <NoBreak>{text}</NoBreak>
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col items-start">
          <LocalLink
            to={work.href}
            className={`${link} text-lg font-semibold decoration-brand decoration-2`}
          >
            {t.service.fullCase}
            <Arrow />
          </LocalLink>
          {service ? (
            <LocalLink
              to={`/services/${service.slug}`}
              className={`${link} text-base decoration-inverse-muted`}
            >
              {t.service.fullService}: {service[lang].name}
              <Arrow />
            </LocalLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
