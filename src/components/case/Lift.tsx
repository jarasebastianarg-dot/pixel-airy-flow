type Image = { src: string; alt: string; width: number; height: number };

type Props = {
  title: string;
  text: string;
  page: Image;
  detail: Image;
  /** Center and width of the detail inside the page, as shares of the width of the page */
  origin: { x: number; y: number; width: number };
  note?: string;
  /** Where the page starts to show, as a share of its width */
  from?: number;
  /** Background color of the page */
  paper?: string;
};

/** A detail of a product page, enlarged over the page it belongs to (see scenes.ts) */
export function Lift({ title, text, page, detail, origin, note, from = 0, paper }: Props) {
  return (
    <div className="lift">
      <div className="lift-page" style={{ background: paper }}>
        <img
          {...page}
          loading="lazy"
          decoding="async"
          style={from ? { marginTop: `${-from * 100}%` } : undefined}
        />
      </div>
      <div className="flex flex-col gap-4 md:pt-2">
        <h3 className="brand-display text-balance text-[clamp(30px,3vw,42px)] leading-[1.04]">
          {title}
        </h3>
        <p className="text-[17px] leading-[1.45] text-muted-foreground md:text-[19px]">{text}</p>
        {note ? <p className="text-sm text-muted-foreground">{note}</p> : null}
      </div>
      <div className="lift-detail" data-x={origin.x} data-y={origin.y} data-width={origin.width}>
        <img {...detail} loading="lazy" decoding="async" className="w-full" />
      </div>
    </div>
  );
}
