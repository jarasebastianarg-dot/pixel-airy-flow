import type { Chapter, Figure as FigureContent } from "@/content/cases/types";
import type { Localized } from "@/i18n/text";
import { Screenshot } from "./Screenshot";

const columns: Record<Chapter["layout"], string> = {
  one: "",
  beside: "",
  two: "md:grid-cols-2",
  three: "md:grid-cols-3",
  gallery: "grid-cols-2 md:grid-cols-3",
  logos: "sm:grid-cols-2 lg:grid-cols-4",
  swatches: "grid-cols-2 md:grid-cols-4",
  text: "",
};

/** The pictures of one chapter, in the grid it asks for */
export function Figures({ chapter }: { chapter: Localized<Chapter> }) {
  return (
    <div className={`grid items-start gap-5 ${columns[chapter.layout]}`}>
      {chapter.figures?.map((f) => (
        <figure
          key={f.src}
          className={`flex min-w-0 flex-col gap-2.5 ${"wide" in f && f.wide ? "col-span-full" : ""}`}
        >
          <Media figure={f} />
          <figcaption className="px-1.5 text-sm leading-normal text-muted-foreground">
            {f.caption}
          </figcaption>
        </figure>
      ))}
      {chapter.swatches?.map((s) => (
        <div
          key={s.hex}
          style={{ background: s.hex, color: s.ink }}
          className="flex aspect-[3/4] flex-col justify-between rounded-[20px] border border-border p-4 md:p-[22px]"
        >
          <span className="text-[15px]">{s.hex}</span>
          <div className="flex flex-col gap-1.5">
            <p className="brand-display text-[22px] leading-tight md:text-[26px]">{s.name}</p>
            <p className="text-sm">{s.use}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Media({ figure: f }: { figure: Localized<FigureContent> }) {
  const style = { aspectRatio: f.ratio };
  if (f.kind === "video") {
    return (
      <video
        src={f.src}
        poster={f.poster}
        controls
        playsInline
        preload="none"
        aria-label={f.caption}
        style={style}
        className="w-full rounded-[20px] bg-ink object-cover"
      />
    );
  }
  const picture = {
    src: f.src,
    alt: f.caption,
    width: f.width,
    height: f.height,
    loading: "lazy" as const,
    decoding: "async" as const,
  };
  if (f.kind === "screenshot") {
    return (
      <Screenshot
        src={f.src}
        alt={f.caption}
        width={f.width}
        height={f.height}
        label={f.label}
        ratio={f.ratio}
        phone={f.whole?.phone}
      />
    );
  }
  if (f.kind === "logo") {
    return (
      <div
        style={{ ...style, background: f.on === "dark" ? "#1E1A17" : "#F0EFEB" }}
        className="relative rounded-[20px] border border-border"
      >
        <img
          {...picture}
          style={{ width: f.logoWidth ?? "auto", height: f.logoHeight ?? "auto" }}
          className="absolute inset-0 m-auto max-w-none"
        />
      </div>
    );
  }
  if (f.kind === "product") {
    return (
      <div className="isolate overflow-hidden rounded-[20px] bg-[#C9C9C9]">
        <img {...picture} style={style} className="w-full object-cover mix-blend-multiply" />
      </div>
    );
  }
  return <img {...picture} style={style} className="w-full rounded-[20px] bg-card object-cover" />;
}
