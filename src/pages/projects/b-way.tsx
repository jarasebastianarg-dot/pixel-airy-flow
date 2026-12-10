import { LocalLink } from "@/components/LocalLink";
import { LanguageToggle } from "@/components/LanguageToggle";
import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { useTr } from "@/i18n/projectTranslate";
import { NextProject, useCaseLabel } from "@/components/case/NextProject";
import { LazyVideo } from "@/components/case/LazyVideo";
import { ArrowLeft } from "lucide-react";
import reel1 from "@/assets/bway/bway-event-reel-1.mp4.asset.json";
import reel2 from "@/assets/bway/bway-event-reel-2.mp4.asset.json";
import barberWeekBr from "@/assets/bway/bway-barber-week-br.mp4.asset.json";

const brandCover = "/media/bway/bway-brand-thumb.webp";

// Packaging: one image per product, plus the back of a box and the accessories pack
const packaging = [
  { url: "/media/bway/bway-b10k-adentro.webp", w: 1600, h: 1600, caption: "B10K clipper box, with the print inside the lid and tray." },
  { url: "/media/bway/bway-sonic-negro.webp", w: 1600, h: 1200, caption: "Sonic hair dryer box, open." },
  { url: "/media/bway/bway-compact-frente.webp", w: 1600, h: 1200, caption: "Compact hair dryer box." },
  { url: "/media/bway/bway-diecut-urban.webp", w: 1600, h: 1200, caption: "Urban clipper box, front." },
  { url: "/media/bway/bway-urban-back.webp", w: 1600, h: 1200, caption: "Urban clipper box, back, with specs and product info." },
  { url: "/media/bway/bway-b10k-accessories.webp", w: 1600, h: 1280, caption: "B10K accessories boxes." },
];

const stores = [
  { url: "/media/bway/ecom-ar-home.webp", w: 1200, h: 5124, market: "Argentina", caption: "Argentina store homepage, in Spanish." },
  { url: "/media/bway/ecom-br-home.webp", w: 1200, h: 4182, market: "Brazil", caption: "Brazil store homepage, in Portuguese." },
  { url: "/media/bway/ecom-us-home.webp", w: 1200, h: 3812, market: "United States", caption: "US store homepage, in English with a Spanish option." },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={fadeUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-3">
      <span className="h-px w-8 bg-accent-1" />
      <span className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-accent-1">
        {children}
      </span>
    </div>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</figcaption>;
}

function Chapter({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal className="grid gap-4 md:grid-cols-12 md:gap-12">
      <div className="md:col-span-4">
        <span className="font-mono text-xs font-semibold tracking-[0.24em] text-accent-1">{n}</span>
        <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tight md:text-3xl">{title}</h3>
      </div>
      <div className="max-w-[60ch] space-y-4 text-base leading-relaxed text-foreground/85 md:col-span-8 md:text-lg">
        {children}
      </div>
    </Reveal>
  );
}

export function BWayProject() {
  const { tr } = useTr();
  const caseLabel = useCaseLabel("b-way");

  const meta = [
    { label: "Role", value: "Product Designer, then Brand Manager" },
    { label: "Year", value: "2023 - 2025" },
    { label: "Scope", value: "Packaging, e-commerce, events, team lead" },
  ];

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      {/* Top bar */}
      <div className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <LocalLink
            to="/"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-accent-1"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {tr("Back to portfolio")}
          </LocalLink>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              {caseLabel}
            </span>
            <LanguageToggle />
          </div>
        </div>
      </div>

      {/* Hero */}
      <section>
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-16 md:px-10 md:pb-20 md:pt-24">
          <Reveal>
            <SectionLabel>B-WAY</SectionLabel>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              {tr("Putting order into a barber tools brand, and growing into its Brand Manager")}
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {tr(
                "B-WAY makes clippers, trimmers and hair dryers for barbers. I joined when the design area was two people and the company was restructuring. I left two years later as Brand Manager, with a five-person team, standard processes and stores in Argentina, Brazil and the US.",
              )}
            </p>
            <dl className="mt-10 grid max-w-3xl grid-cols-1 gap-6 border-t border-border/60 pt-6 sm:grid-cols-3">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                    {tr(m.label)}
                  </dt>
                  <dd className="mt-2 text-sm font-semibold text-foreground md:text-base">{tr(m.value)}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-20 md:px-10 md:pb-28">
          <figure>
            <div className="overflow-hidden rounded-[calc(var(--radius)+18px)] border border-border bg-card shadow-[var(--shadow-card)]">
              <img
                src={brandCover}
                alt={tr("B-WAY packaging for the Urban, B10K, Sonic and Compact lines")}
                width={1600}
                height={1067}
                fetchPriority="high"
                decoding="async"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <Caption>{tr("The packaging line: Urban, B10K, Sonic and Compact.")}</Caption>
          </figure>
        </div>
      </section>

      {/* The situation */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-6 py-20 md:grid md:grid-cols-12 md:gap-12 md:px-10 md:py-28">
          <Reveal className="md:col-span-4">
            <SectionLabel>{tr("The situation")}</SectionLabel>
          </Reveal>
          <Reveal className="mt-6 max-w-[60ch] space-y-5 text-lg leading-relaxed text-foreground/85 md:col-span-8 md:mt-0 md:text-xl">
            <p>
              {tr(
                "When I joined in November 2023, B-WAY was in the middle of a restructuring and the company was disorganized. The design area was two people. My job was to bring order: set up standard processes for the area and produce the graphic pieces the brand needed.",
              )}
            </p>
            <p>
              {tr(
                "Little by little I took the lead, and in August 2024 I was named Brand Manager. From then on I supervised and delegated the team's work while keeping the brand's quality and look, designed websites and packaging, and helped open new markets.",
              )}
            </p>
            <p className="text-base text-muted-foreground md:text-lg">
              {tr(
                "It was my first in-house role, and the place where I learned to run a brand. It was also my first time working on Shopify and e-commerce.",
              )}
            </p>
          </Reveal>
        </div>
      </section>

      {/* What I did */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <SectionLabel>{tr("What I did")}</SectionLabel>
          </Reveal>

          {/* 01 Packaging */}
          <div className="mt-12">
            <Chapter n="01" title={tr("A packaging system for the whole line")}>
              <p>
                {tr(
                  "I designed the packaging for every product line. Each product has its own color and lettering, and all of them share the B-WAY logo, the bold type and a printed inside, so the boxes read as one brand on a shelf.",
                )}
              </p>
              <p>
                {tr("I worked directly with the factory in China, from die-cut approval to the final print run.")}
              </p>
            </Chapter>
            <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {packaging.map((p) => (
                <Reveal key={p.url}>
                  <figure>
                    <div className="overflow-hidden rounded-[calc(var(--radius)+14px)] border border-border bg-card shadow-[var(--shadow-card)]">
                      <img
                        src={p.url}
                        alt={tr(p.caption)}
                        width={p.w}
                        height={p.h}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                    <Caption>{tr(p.caption)}</Caption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>

          {/* 02 E-commerce */}
          <div className="mt-24 border-t border-border/60 pt-20 md:mt-32 md:pt-28">
            <Chapter n="02" title={tr("An online store for each market")}>
              <p>
                {tr(
                  "I set up and ran the brand's stores on Tiendanube and Shopify, one for Argentina, one for Brazil and one for the US: catalog, local copy and payments for each country. The Brazil and US stores were part of opening those markets.",
                )}
              </p>
            </Chapter>
            <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3">
              {stores.map((s) => (
                <Reveal key={s.url}>
                  <figure>
                    <div className="overflow-hidden rounded-[calc(var(--radius)+10px)] border border-border bg-card shadow-[var(--shadow-card)]">
                      <div className="flex items-center gap-3 border-b border-border bg-secondary/60 px-4 py-2.5">
                        <span className="flex gap-1.5" aria-hidden>
                          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                        </span>
                        <span className="flex-1 truncate rounded-full bg-background px-3 py-1 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                          B-WAY · {tr(s.market)}
                        </span>
                      </div>
                      <div
                        className="h-[26rem] overflow-y-auto overscroll-contain bg-background md:h-[30rem]"
                        tabIndex={0}
                        aria-label={tr(s.caption)}
                      >
                        <img
                          src={s.url}
                          alt={tr(s.caption)}
                          width={s.w}
                          height={s.h}
                          loading="lazy"
                          decoding="async"
                          className="block h-auto w-full"
                        />
                      </div>
                    </div>
                    <Caption>{tr(s.caption)}</Caption>
                  </figure>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              {tr("Scroll inside each window to see the full page.")}
            </p>
          </div>

          {/* 03 Events */}
          <div className="mt-24 border-t border-border/60 pt-20 md:mt-32 md:pt-28">
            <Chapter n="03" title={tr("Stands at Barber Week")}>
              <p>
                {tr(
                  "I designed and organized our stands at Barber Week in Buenos Aires and in Brazil: stand design, graphics, logistics and setup. For Brazil I traveled to build the stand on site, then worked it for the brand.",
                )}
              </p>
              <p>{tr("I also trained the brand educators who ran the live demos at the stand.")}</p>
            </Chapter>
            <Reveal className="mt-12">
              <figure>
                <div className="overflow-hidden rounded-[calc(var(--radius)+18px)] border border-border bg-black shadow-[var(--shadow-card)]">
                  <LazyVideo
                    src={barberWeekBr.url}
                    label={tr("The B-WAY stand at Barber Week Brazil.")}
                    width={1024}
                    height={576}
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <Caption>{tr("The B-WAY stand at Barber Week Brazil.")}</Caption>
              </figure>
            </Reveal>
            <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
              <Reveal>
                <figure>
                  <div className="overflow-hidden rounded-[calc(var(--radius)+18px)] border border-border bg-black shadow-[var(--shadow-card)]">
                    <LazyVideo
                      src={reel1.url}
                      label={tr("Barber Week Buenos Aires: talks and live demos by the brand educators.")}
                      width={360}
                      height={640}
                      className="aspect-[9/16] w-full object-cover"
                    />
                  </div>
                  <Caption>{tr("Barber Week Buenos Aires: talks and live demos by the brand educators.")}</Caption>
                </figure>
              </Reveal>
              <Reveal>
                <figure>
                  <div className="overflow-hidden rounded-[calc(var(--radius)+18px)] border border-border bg-black shadow-[var(--shadow-card)]">
                    <LazyVideo
                      src={reel2.url}
                      label={tr("A brand educator doing a live cut at the stand.")}
                      width={720}
                      height={1280}
                      className="aspect-[9/16] w-full object-cover"
                    />
                  </div>
                  <Caption>{tr("A brand educator doing a live cut at the stand.")}</Caption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* What changed */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-6 py-20 md:grid md:grid-cols-12 md:gap-12 md:px-10 md:py-28">
          <Reveal className="md:col-span-4">
            <SectionLabel>{tr("What changed")}</SectionLabel>
          </Reveal>
          <Reveal className="mt-6 max-w-[60ch] space-y-5 text-lg leading-relaxed text-foreground/85 md:col-span-8 md:mt-0 md:text-xl">
            <p>
              {tr(
                "The design area went from two people to a five-person team that I led as Brand Manager. The work followed standard processes, so I could delegate pieces and review them without the brand losing its look.",
              )}
            </p>
            <p>
              {tr(
                "B-WAY sold online in Argentina, Brazil and the US, each market with its own store, and every product launched in packaging from the same system.",
              )}
            </p>
            <p className="text-base text-muted-foreground md:text-lg">
              {tr(
                "For me it was where I learned to lead a team and to look after a brand across packaging, stores and events at the same time.",
              )}
            </p>
          </Reveal>
        </div>
      </section>

      <NextProject current="b-way" />
    </main>
  );
}
