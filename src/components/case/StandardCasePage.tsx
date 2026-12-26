import type { ComponentProps, ReactNode } from "react";
import type { StandardCase } from "@/content/cases/types";
import { useLocalized } from "@/i18n/text";
import { CaseLayout } from "./CaseLayout";
import { Figures } from "./Figures";
import { SectionIntro } from "./SectionIntro";

type Props = Omit<ComponentProps<typeof CaseLayout>, "content" | "children"> & {
  content: StandardCase;
  /** The piece of the chapter marked as special in the content */
  special?: ReactNode;
};

/** A case told in chapters: title, text and pictures */
export function StandardCasePage({ content, special, ...layout }: Props) {
  const { chapters } = useLocalized(content);
  return (
    <CaseLayout {...layout} content={content}>
      {chapters.map((chapter) => (
        <section key={chapter.title} className="flex flex-col gap-8 px-2 pt-[72px] md:pt-24">
          <SectionIntro title={chapter.title} text={chapter.text} />
          {chapter.special ? special : null}
          {chapter.figures || chapter.swatches ? <Figures chapter={chapter} /> : null}
        </section>
      ))}
    </CaseLayout>
  );
}
