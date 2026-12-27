import { useRef, useState, type ReactNode } from "react";
import { CaseLayout } from "@/components/case/CaseLayout";
import { Screenshot } from "@/components/case/Screenshot";
import { SectionIntro } from "@/components/case/SectionIntro";
import { Logo } from "@/components/site/Logo";
import { focusRing, sectionTitle } from "@/components/site/styles";
import { xtendoGlobal } from "@/content/cases/xtendo-global";
import { useLocalized, type Localized } from "@/i18n/text";
import { swapImage } from "@/motion/swap";

type Content = Localized<typeof xtendoGlobal>;

const section = "flex flex-col gap-8 px-2 pt-[60px] md:pt-20";

export function XtendoGlobalProject() {
  const c = useLocalized(xtendoGlobal);
  return (
    <CaseLayout
      slug="xtendo-global"
      content={xtendoGlobal}
      service="brand-identity"
      coverSrcSet="/work/xtendo/xtendo-cover-grid.webp 1600w, /work/xtendo/cover-2400.webp 2400w"
    >
      <section className={section}>
        <SectionIntro title={c.manual.title} text={c.manual.text} />
        <div className="grid items-start gap-5 md:grid-cols-[1.12fr_1fr]">
          <Piece picture={c.manual.cover} ratio="16/9" />
          <div className="manual-pages grid grid-cols-2 gap-3.5 md:gap-5">
            {c.manual.pages.map((p) => (
              <Piece key={p.src} picture={p} ratio="16/9" />
            ))}
          </div>
        </div>
      </section>

      <Templates content={c.templates} />
      <Comparison content={c.comparison} />
      <Videos content={c.videos} />

      <section className="grid items-center gap-6 px-2 pt-[60px] md:grid-cols-[1fr_2.3fr] md:gap-8 md:pt-[88px]">
        <div className="flex flex-col gap-5">
          <h2 className="brand-display text-balance text-[clamp(34px,3vw,42px)] leading-[1.04]">
            {c.talent.title}
          </h2>
          <p className="text-[17px] leading-[1.55] text-muted-foreground">{c.talent.text}</p>
        </div>
        <div className="grid grid-cols-2 gap-3.5 md:gap-5">
          {c.talent.pages.map((p) => (
            <Piece key={p.src} picture={p} ratio="1.414/1" />
          ))}
        </div>
      </section>

      <Webinars content={c.webinars} />

      <section className={section}>
        <SectionIntro title={c.infographics.title} text={c.infographics.text} />
        <div className="phone-row md:grid md:grid-cols-4 md:gap-5">
          {c.infographics.list.map((p) => (
            <Piece key={p.src} picture={p} ratio="4/5" />
          ))}
        </div>
      </section>
    </CaseLayout>
  );
}

/** A picture with its caption */
function Piece({
  picture: p,
  ratio,
}: {
  picture: { src: string; width: number; height: number; caption: string };
  ratio: string;
}) {
  return (
    <figure className="flex min-w-0 flex-col gap-2.5">
      <img
        src={p.src}
        alt={p.caption}
        width={p.width}
        height={p.height}
        loading="lazy"
        decoding="async"
        style={{ aspectRatio: ratio }}
        className="w-full rounded-[14px] bg-card object-cover md:rounded-[20px]"
      />
      <figcaption className="px-1.5 text-sm leading-[1.45] text-muted-foreground">
        {p.caption}
      </figcaption>
    </figure>
  );
}

function Templates({ content: c }: { content: Content["templates"] }) {
  return (
    <section className={section}>
      <SectionIntro title={c.title} text={c.text} />
      <div className="grid gap-5 md:grid-cols-[2.05fr_1fr]">
        <div className="grid grid-cols-2 gap-3.5 md:gap-5">
          {c.documents.map((p) => (
            <Piece key={p.src} picture={p} ratio="1/1.414" />
          ))}
        </div>
        <div className="flex flex-col justify-between gap-8 rounded-[28px] bg-foreground p-8 text-background">
          <Logo className="h-12 w-[60.7px]" />
          <div className="flex flex-col gap-3.5">
            <h3 className="brand-display text-balance text-[clamp(26px,2.3vw,34px)] leading-[1.08]">
              {c.aiTitle}
            </h3>
            <p className="text-[17px] leading-normal">{c.aiText}</p>
          </div>
        </div>
      </div>
      <div className="phone-row md:grid md:grid-cols-3 md:gap-5">
        {c.posts.map((p) => (
          <Piece key={p.src} picture={p} ratio="4/5" />
        ))}
      </div>
    </section>
  );
}

/** The old brand next to the new one, one piece at a time */
function Comparison({ content: c }: { content: Content["comparison"] }) {
  const [chosen, setChosen] = useState(0);
  const pair = c.pairs[chosen];
  const images = useRef<HTMLDivElement>(null);
  const choose = (i: number) => {
    if (i === chosen) return;
    images.current?.querySelectorAll("img").forEach((img) => swapImage(img, i < chosen));
    setChosen(i);
  };
  return (
    <section className={section}>
      <SectionIntro title={c.title} text={c.text} />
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

function Videos({ content: c }: { content: Content["videos"] }) {
  return (
    <section className="brand-dark mt-14 grid items-start gap-x-5 gap-y-8 rounded-[36px] bg-card p-[clamp(24px,4.5vw,64px)] text-foreground sm:grid-cols-2 lg:grid-cols-[1.05fr_1fr_1fr]">
      <div className="flex flex-col gap-5 max-lg:col-span-full lg:pr-9">
        <h2 className={sectionTitle}>{c.title}</h2>
        <p className="text-lg leading-[1.6] text-muted-foreground">{c.text}</p>
        <p className="text-sm leading-normal text-muted-foreground">{c.note}</p>
      </div>
      {c.list.map((v) => (
        <figure key={v.src} className="flex min-w-0 flex-col gap-2.5">
          <video
            src={v.src}
            poster={v.poster}
            controls
            playsInline
            preload="none"
            aria-label={v.title}
            className="aspect-[4/5] w-full rounded-[14px] bg-[#0A1230] object-cover md:rounded-[20px]"
          />
          <figcaption className="px-1.5 text-sm leading-[1.45] text-muted-foreground">
            <strong className="font-medium text-foreground">{v.title}</strong>
            <br />
            {v.text}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}

/** Colors of the funnel, from visits to leads */
const funnelColors = ["bg-subtle", "bg-foreground", "bg-brand"];

function Webinars({ content: c }: { content: Content["webinars"] }) {
  return (
    <section
      id="webinars"
      className="mt-14 flex scroll-mt-24 flex-col gap-9 rounded-[36px] bg-card p-[clamp(24px,4.5vw,64px)]"
    >
      <SectionIntro title={c.title} text={c.text} />
      <div className="flex flex-col gap-2.5 border-t border-border pt-8">
        <h3 className="brand-display text-[30px] leading-[1.1] tracking-[-0.03em]">{c.campaign}</h3>
        <p className="max-w-[820px] text-base leading-[1.6] text-muted-foreground">
          {c.campaignText}
        </p>
      </div>

      <div className="numbers">
        <div className="bg-foreground! text-background">
          <p className="big text-[clamp(84px,10vw,150px)]">{c.signups.value}</p>
          <p className="text-[17px] leading-[1.3] tracking-[-0.01em] md:text-[19px]">
            {c.signups.label}
          </p>
        </div>
        <ul>
          {c.funnel.map((step, i) => (
            <li
              key={step.label}
              className="grid grid-cols-[minmax(0,1fr)_104px] items-center gap-x-3.5 md:grid-cols-[minmax(0,1fr)_132px] md:gap-x-5"
            >
              <div
                aria-hidden
                className="h-[42px] overflow-hidden rounded-[10px] bg-border md:h-[52px]"
              >
                <div
                  style={{ width: step.width }}
                  className={`numbers-bar h-full rounded-[10px] ${funnelColors[i]}`}
                />
              </div>
              <p>
                <span className="number block text-[32px] font-semibold leading-none tracking-[-0.05em] md:text-[40px]">
                  {step.value}
                </span>{" "}
                <span className="mt-1 block text-sm text-muted-foreground">{step.label}</span>
              </p>
            </li>
          ))}
        </ul>
        <div>
          {/* The share of people who opened the email */}
          <span aria-hidden className="absolute inset-y-0 left-0 -z-10 w-[38.1%] bg-input/55" />
          <p className="big text-[clamp(60px,6vw,88px)]">{c.opens.value}</p>
          <p className="text-[17px] leading-[1.3] tracking-[-0.01em] md:text-[19px]">
            {c.opens.label}
          </p>
        </div>
        <div>
          <h4 className="text-[17px] font-bold leading-[1.3] tracking-[-0.01em] md:text-[19px]">
            {c.other.title}
          </h4>
          <ul className="grid grid-cols-3 gap-3 xl:gap-5">
            {c.other.numbers.map((n) => (
              <li key={n.label}>
                <p className="big text-[26px] md:text-[clamp(28px,3.7vw,42px)] xl:text-[clamp(44px,4.4vw,64px)]">
                  {n.value}
                </p>
                <p className="mt-2.5 text-[13px] leading-[1.3] md:text-[15px]">{n.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{c.source}</p>

      <div className="grid items-start gap-7 md:grid-cols-[1.75fr_1fr_1fr] md:gap-5">
        <CampaignPiece title={c.landing.title} text={c.landing.text}>
          <Screenshot
            src={c.landing.src}
            alt={c.landing.title}
            width={c.landing.width}
            height={c.landing.height}
            label={c.landing.title}
            className="aspect-[4/5] md:aspect-auto md:h-[520px]"
          />
        </CampaignPiece>
        <CampaignPiece title={c.post.title} text={c.post.text}>
          <img
            src={c.post.src}
            alt={c.post.text}
            width={c.post.width}
            height={c.post.height}
            loading="lazy"
            decoding="async"
            className="aspect-square w-full rounded-[14px] border border-border object-cover md:rounded-[20px]"
          />
        </CampaignPiece>
        <CampaignPiece title={c.email.title} text={c.email.text}>
          <Screenshot
            src={c.email.src}
            alt={c.email.title}
            width={c.email.width}
            height={c.email.height}
            label="HubSpot"
            className="aspect-square md:aspect-[55/98] md:max-h-[520px]"
          />
        </CampaignPiece>
      </div>
    </section>
  );
}

function CampaignPiece({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <figure className="flex min-w-0 flex-col gap-2.5">
      {children}
      <figcaption className="px-1.5 text-sm leading-[1.45] text-muted-foreground">
        <strong className="font-medium text-foreground">{title}.</strong> {text}
      </figcaption>
    </figure>
  );
}
