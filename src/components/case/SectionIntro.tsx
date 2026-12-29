import type { ReactNode } from "react";
import { NoBreak } from "@/components/site/NoBreak";
import { sectionTitle } from "@/components/site/styles";
import type { Decision } from "@/content/cases/types";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Localized } from "@/i18n/text";

type Props = {
  title: ReactNode;
  text: string | string[];
  /** The choice behind this part of the work, and its reason */
  decision?: Localized<Decision>;
  /** The paragraphs go below the title, for narrow columns */
  stacked?: boolean;
};

/** Title on the left, one or more paragraphs on the right and, below them, why he did it that way */
export function SectionIntro({ title, text, decision, stacked = false }: Props) {
  const { t } = useLanguage();
  return (
    <div className={stacked ? "flex flex-col gap-6" : "flex flex-wrap gap-x-20 gap-y-6"}>
      <h2
        className={`min-w-0 ${stacked ? "" : "flex-[1_1_400px] max-sm:basis-full"} ${sectionTitle}`}
      >
        {title}
      </h2>
      <div
        className={`flex min-w-0 flex-col gap-3.5 text-lg leading-[1.6] text-muted-foreground ${stacked ? "" : "flex-[1.3_1_480px] max-sm:basis-full"}`}
      >
        {[text].flat().map((p) => (
          <p key={p}>{p}</p>
        ))}
        {decision ? (
          <div className="mt-3 grid grid-cols-[14px_1fr] gap-x-4 border-t border-input pt-5">
            <span aria-hidden className="slant ml-1 mt-1 h-[18px] w-[7px]" />
            <div className="flex flex-col gap-1.5">
              <p className="text-[15px] leading-[1.6]">{t.case.why}</p>
              <h3 className="text-balance text-[21px] font-medium leading-[1.25] tracking-[-0.025em] text-foreground">
                <NoBreak>{decision.title}</NoBreak>
              </h3>
              <p className="text-[17px] leading-[1.55]">{decision.why}</p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
