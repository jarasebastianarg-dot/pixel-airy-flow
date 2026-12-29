import { useRef, useState } from "react";
import { focusRing } from "@/components/site/styles";
import type { ComparisonContent } from "@/content/cases/types";
import type { Localized } from "@/i18n/text";
import { swapImage } from "@/motion/swap";
import { SectionIntro } from "./SectionIntro";

/** The old brand next to the new one, one piece at a time */
export function Comparison({ content: c }: { content: Localized<ComparisonContent> }) {
  const [chosen, setChosen] = useState(0);
  const pair = c.pairs[chosen];
  const images = useRef<HTMLDivElement>(null);
  const choose = (i: number) => {
    if (i === chosen) return;
    images.current?.querySelectorAll("img").forEach((img) => swapImage(img, i < chosen));
    setChosen(i);
  };
  return (
    <section className="flex flex-col gap-8 px-2 pt-[60px] md:pt-20">
      <SectionIntro title={c.title} text={c.text} decision={c.decision} />
      <div className="flex flex-col gap-6">
        <div role="group" aria-label={c.choose} className="flex flex-wrap gap-2">
          {c.pairs.map((p, i) => (
            <button
              key={p.name}
              type="button"
              aria-pressed={i === chosen}
              onClick={() => choose(i)}
              className={`compare-tab min-h-11 cursor-pointer rounded-full border px-3.5 text-sm md:px-[18px] md:text-[15px] ${focusRing} ${
                i === chosen
                  ? "border-foreground bg-foreground text-background"
                  : "border-input hover:border-foreground"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div ref={images} className="grid gap-5 md:grid-cols-2">
          {[
            { label: c.before, src: pair.before, tag: "bg-card" },
            { label: c.after, src: pair.after, tag: "bg-foreground text-background" },
          ].map((side) => (
            <figure key={side.label} className="flex flex-col items-start gap-3">
              <figcaption
                className={`rounded-full px-3 py-[5px] text-[13px] md:px-3.5 md:py-[7px] md:text-sm ${side.tag}`}
              >
                {side.label}
              </figcaption>
              <div className="relative w-full overflow-hidden rounded-[14px] md:rounded-[20px]">
                <img
                  src={side.src}
                  alt={`${side.label}: ${pair.name}`}
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full rounded-[inherit] border border-border object-cover"
                />
              </div>
            </figure>
          ))}
        </div>
        <p aria-live="polite" className="max-w-[760px] text-xl leading-[1.4] tracking-[-0.015em]">
          {pair.note}
        </p>
      </div>
    </section>
  );
}
