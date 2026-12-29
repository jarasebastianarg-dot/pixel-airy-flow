import { ArrowRight } from "lucide-react";
import { LocalLink } from "@/components/LocalLink";
import type { Need } from "@/components/site/ContactForm";
import { SectionLink } from "@/components/site/SectionLink";
import { focusRing } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";
import { pickNeed } from "@/lib/contactNeed";
import { getService } from "@/lib/services";

/** Services a case can lead to, with their price */
export type ClosingService = "brand-identity" | "shopify-stores" | "packaging-design";

type Props = ({ kind: "case"; service: ClosingService } | { kind: "service" | "about" }) & {
  /** What the contact form starts with */
  need?: Need;
};

/** The last block of every page: what to do next */
export function Closing(props: Props) {
  const { lang, t } = useLanguage();
  const c = t.closing;
  const need = props.need ?? (props.kind === "case" ? getService(props.service)!.need : undefined);
  const onContact = need ? () => pickNeed(need) : undefined;
  const about = props.kind === "about";
  const inline = `brand-link text-foreground ${focusRing}`;
  return (
    <section
      data-cta={`${props.kind}_end`}
      className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8 rounded-[36px] bg-card px-[clamp(24px,4.5vw,64px)] py-[clamp(32px,5vw,72px)]"
    >
      <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-[18px] max-sm:basis-full">
        <h2 className="brand-display text-balance text-[clamp(40px,5.4vw,76px)] leading-[0.96] tracking-[-0.05em]">
          {c[props.kind]}
        </h2>
        <p className="max-w-[620px] text-xl leading-[1.55] text-muted-foreground">
          {about ? c.aboutBody : c.body}{" "}
          {props.kind === "case" ? (
            <LocalLink to={`/services/${props.service}`} className={inline}>
              {c.services[props.service]} {/* The currency and the number stay on the same line */}
              {getService(props.service)![lang].price.amount.replace(" ", "\u00a0")}
            </LocalLink>
          ) : null}
          {props.kind === "service" ? (
            <SectionLink to="/#services" className={inline}>
              {c.allPackages}
            </SectionLink>
          ) : null}
        </p>
      </div>
      <div className="flex flex-col items-start gap-4">
        <SectionLink to="/#contact" onClick={onContact} className={`brand-cta ${focusRing}`}>
          {about ? c.aboutCta : t.cta}
          <ArrowRight aria-hidden className="h-5 w-5" />
        </SectionLink>
        <SectionLink
          to="/#contact"
          onClick={onContact}
          className={`brand-link text-lg ${focusRing}`}
        >
          {c.call}
        </SectionLink>
      </div>
    </section>
  );
}
