import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { Need } from "@/components/site/ContactForm";
import { SectionLink } from "@/components/site/SectionLink";
import { focusRing } from "@/components/site/styles";
import { pictures, type Picture } from "@/content/pictures";
import { useLanguage } from "@/i18n/LanguageContext";
import { pickNeed } from "@/lib/contactNeed";
import { withPhoneVersion } from "@/lib/images";

type Props = {
  /** Small line above the title */
  label: string;
  title: string;
  intro?: string;
  /** Name of the button in the statistics */
  cta: string;
  /** What the contact form starts with */
  need?: Need;
  /** The page has its case further down, at #case */
  seeCase?: boolean;
  picture: Picture;
  children?: ReactNode;
};

/** The top of the service, topic and agency pages: what it is about, next to real work */
export function PageHero({ label, title, intro, cta, need, seeCase, picture, children }: Props) {
  const { lang, t } = useLanguage();
  const src = `/work/pages/${picture}.webp`;
  return (
    <section className="grid items-center gap-x-[clamp(32px,4.5vw,72px)] gap-y-9 rounded-[36px] bg-card px-[22px] pb-[22px] pt-7 md:p-[clamp(24px,3.4vw,48px)] lg:grid-cols-[1.12fr_1fr]">
      <div className="flex min-w-0 flex-col gap-6 md:gap-7 lg:py-4 lg:pl-3">
        <p className="text-base leading-[1.3] text-muted-foreground first-letter:uppercase">
          {label}
        </p>
        <h1 className="brand-display text-balance text-[40px] leading-[0.98] md:text-[clamp(44px,4.5vw,68px)]">
          {title}
        </h1>
        {intro ? (
          <p className="max-w-[620px] text-lg leading-[1.55] text-muted-foreground md:text-xl">
            {intro}
          </p>
        ) : null}
        <div data-cta={cta} className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <SectionLink
            to="/#contact"
            onClick={need ? () => pickNeed(need) : undefined}
            className={`brand-cta ${focusRing}`}
          >
            {t.cta}
            <ArrowRight aria-hidden className="h-5 w-5" />
          </SectionLink>
          {seeCase ? (
            <a
              href="#case"
              className={`brand-link inline-flex min-h-11 items-center text-[17px] ${focusRing}`}
            >
              {t.service.seeCase}
            </a>
          ) : null}
        </div>
        {children}
      </div>
      <img
        src={src}
        srcSet={withPhoneVersion(src, 1600)}
        sizes="(min-width: 1408px) 620px, (min-width: 1024px) 45vw, 100vw"
        alt={pictures[picture][lang]}
        width={1600}
        height={1200}
        fetchPriority="high"
        className="aspect-[4/3] w-full rounded-[18px] object-cover md:rounded-[24px]"
      />
    </section>
  );
}
