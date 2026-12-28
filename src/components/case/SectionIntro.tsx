import type { ReactNode } from "react";
import { sectionTitle } from "@/components/site/styles";

type Props = {
  title: ReactNode;
  text: string | string[];
  /** The paragraphs go below the title, for narrow columns */
  stacked?: boolean;
};

/** Title on the left, one or more paragraphs on the right */
export function SectionIntro({ title, text, stacked = false }: Props) {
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
      </div>
    </div>
  );
}
