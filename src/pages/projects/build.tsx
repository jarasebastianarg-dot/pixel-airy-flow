import { LocalLink } from "@/components/LocalLink";
import { LanguageToggle } from "@/components/LanguageToggle";
import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { useTr } from "@/i18n/projectTranslate";
import { NextProject, useCaseLabel } from "@/components/case/NextProject";
import { LazyVideo } from "@/components/case/LazyVideo";
import { ArrowLeft } from "lucide-react";

const CARBON = "#1F2226";
const HUESO = "#ECEBE6";
const CORAL = "#FF5546";

const W = "/work/build";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

function Reveal({
  children,
  className,
  stagger = 0.1,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={{ show: { transition: { staggerChildren: stagger } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</figcaption>
  );
}

/** Small "Before" / "After" tag shown above a visual. */
function Tag({ children, tone }: { children: React.ReactNode; tone: "before" | "after" }) {
  return (
    <span
      className="mb-3 inline-flex items-center gap-2 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em]"
      style={{ color: tone === "after" ? CORAL : undefined }}
    >
      <span
        className={`h-2 w-2 rounded-full ${tone === "before" ? "bg-muted-foreground/50" : ""}`}
        style={tone === "after" ? { backgroundColor: CORAL } : undefined}
      />
      <span className={tone === "before" ? "text-muted-foreground" : ""}>{children}</span>
    </span>
  );
}

/** One slide or board image, shown large with a soft frame. */
function Shot({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <div className="overflow-hidden rounded-[calc(var(--radius)+12px)] border border-border bg-card shadow-[var(--shadow-card)]">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
    </div>
  );
}

function Chapter({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal className="max-w-2xl" stagger={0.08}>
      <motion.div
        variants={fadeUp}
        className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-accent-1"
      >
        {index}
      </motion.div>
      <motion.h3
        variants={fadeUp}
        className="mt-3 text-2xl font-bold leading-tight tracking-tight md:text-4xl"
      >
        {title}
      </motion.h3>
      <motion.div
        variants={fadeUp}
        className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg"
      >
        {children}
      </motion.div>
    </Reveal>
  );
}

const deckPairs = [
  {
    before: `${W}/deck-old-3.webp`,
    after: `${W}/deck-new-2.webp`,
    caption: "The \"Who we are\" page.",
  },
  {
    before: `${W}/deck-old-4.webp`,
    after: `${W}/deck-new-3.webp`,
    caption: "The \"What we do\" page, with the process from the idea to the dismantling.",
  },
  {
    before: `${W}/deck-old-5.webp`,
    after: `${W}/deck-new-4.webp`,
    caption: "The page about construction and marketing.",
  },
];

const delivered = [
  "New logo, with and without the tagline, and the b on its own",
  "Six modular pieces for patterns, icons and animations",
  "Color palette with proportions: Carbón, Hueso, Grafito and Coral",
  "Urbanist as the brand typeface",
  "Sales presentation rebuilt with the new identity",
];

export function BuildProject() {
  const { tr } = useTr();
  const caseLabel = useCaseLabel("build");

  const meta = [
    { label: "Role", value: "Brand identity, with Tango Studio" },
    { label: "Year", value: "2026" },
    { label: "Scope", value: "Logo, visual identity, sales presentation" },
  ];

  return (
    <main className="min-h-screen w-full [overflow-x:clip] bg-background text-foreground">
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

      {/* Hero: full-bleed photo with the new logo on top */}
      <section style={{ backgroundColor: CARBON, color: HUESO }}>
        <div className="relative w-full overflow-hidden">
          <img
            src={`${W}/identity-1.webp`}
            alt={tr("A welder at work, with the new build logo and the tagline Diseño y construcción de stands on top")}
            width={1920}
            height={1081}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="block aspect-[4/3] w-full object-cover sm:aspect-[16/9] md:aspect-auto md:h-[min(88vh,1080px)]"
          />
        </div>

        <div className="mx-auto max-w-6xl px-6 pb-16 pt-14 md:px-10 md:pb-24 md:pt-20">
          <Reveal stagger={0.1}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: CORAL }} />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.24em]" style={{ color: CORAL }}>
                build
              </span>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="mt-6 max-w-4xl text-4xl font-bold leading-[1.04] tracking-tight md:text-6xl"
            >
              {tr("A new identity that shows the design side of a company that builds stands")}
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-2xl text-base leading-relaxed opacity-75 md:text-lg"
            >
              {tr("build is an Argentine company that designs and builds stands for fairs and events. We kept the essence of the logo they had and gave them a new one, a visual identity and a sales presentation that uses it.")}
            </motion.p>
            <motion.dl
              variants={fadeUp}
              className="mt-10 grid grid-cols-1 gap-6 border-t border-white/15 pt-6 sm:grid-cols-3"
            >
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] opacity-60">
                    {tr(m.label)}
                  </dt>
                  <dd className="mt-2 text-base font-semibold">{tr(m.value)}</dd>
                </div>
              ))}
            </motion.dl>
          </Reveal>
        </div>
      </section>

      {/* The brief */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-6 py-20 md:grid md:grid-cols-12 md:gap-12 md:px-10 md:py-28">
          <Reveal className="md:col-span-4" stagger={0.08}>
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl"
            >
              {tr("The brief")}
            </motion.h2>
          </Reveal>
          <Reveal className="mt-8 md:col-span-8 md:mt-0" stagger={0.08}>
            <motion.p
              variants={fadeUp}
              className="text-lg leading-relaxed text-foreground/85 md:text-xl"
            >
              {tr("build takes each stand from the idea to the design, the render, the construction, the event and the dismantling. They had a logo they made themselves. It was correct and it talked about construction, with two set squares and a catalog typeface, but the design work, which is what sets them apart, barely showed.")}
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {tr("They asked us to show the creative side of the team. They didn't want to be seen as a company that only builds stands. They wanted people to see the design too.")}
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {tr("I did this project with Tango Studio, the design studio I run as a team of two.")}
            </motion.p>
          </Reveal>
        </div>
      </section>

      {/* What we did */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <Reveal stagger={0.08}>
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl"
            >
              {tr("What we did")}
            </motion.h2>
          </Reveal>

          {/* 01 Before and after */}
          <div className="mt-16">
            <Chapter index="01" title={tr("The old logo and the new one")}>
              <p>
                {tr("We kept what was already theirs: the name in lowercase and the dot. The set squares around the name are gone, and the structure moved inside the letters.")}
              </p>
            </Chapter>

            <Reveal className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2" stagger={0.08}>
              <motion.figure variants={fadeUp}>
                <Tag tone="before">{tr("Before")}</Tag>
                <Shot
                  src={`${W}/deck-old-1.webp`}
                  alt={tr("The old build logo: two set squares around the name in a catalog typeface")}
                  width={1600}
                  height={900}
                />
                <Caption>{tr("The logo build made themselves.")}</Caption>
              </motion.figure>
              <motion.figure variants={fadeUp}>
                <Tag tone="after">{tr("After")}</Tag>
                <Shot
                  src={`${W}/identity-2.webp`}
                  alt={tr("The new build logo in light letters on a dark background, with a coral dot")}
                  width={1920}
                  height={1081}
                />
                <Caption>{tr("The new logo in Hueso on Carbón.")}</Caption>
              </motion.figure>
            </Reveal>
          </div>

          {/* 02 How the logo is built */}
          <div className="mt-24 md:mt-32">
            <Chapter index="02" title={tr("A logo built the way a stand is built")}>
              <p>
                {tr("A stand is made of pieces that repeat, and so is the logo: modular pieces joined by the same joint, like panels. The dot of the i is the idea behind each stand, and it is the only piece in color.")}
              </p>
              <p>
                {tr("Everything is measured from the stem. The dot is as wide as the stem and the joint is one seventh of it. The d is the b rotated, and their counters keep both letters readable from far away. With the six pieces we can also make patterns, icons and animations.")}
              </p>
            </Chapter>

            <Reveal className="mt-12 space-y-10" stagger={0.08}>
              <motion.figure variants={fadeUp}>
                <Shot
                  src={`${W}/identity-4.webp`}
                  alt={tr("The b isotype with a coral bowl, the logo with its tagline, and the minimum sizes")}
                  width={1920}
                  height={1081}
                />
                <Caption>{tr("The b on its own, the logo with its tagline, and the minimum sizes.")}</Caption>
              </motion.figure>
              <motion.figure variants={fadeUp}>
                <Shot
                  src={`${W}/identity-5.webp`}
                  alt={tr("The logo next to a pattern of dots with one coral dot")}
                  width={1920}
                  height={1081}
                />
                <Caption>{tr("A dot pattern made from the logo pieces.")}</Caption>
              </motion.figure>
            </Reveal>
          </div>

          {/* 03 Versions */}
          <div className="mt-24 md:mt-32">
            <Chapter index="03" title={tr("One drawing, three versions")}>
              <p>
                {tr("The version with the tagline, Diseño y construcción de stands, is for people who don't know build yet. Once they do, the name goes alone. The b by itself fits square spaces. The drawing is the same in all three and the spacing never changes.")}
              </p>
            </Chapter>

            <Reveal className="mt-12">
              <motion.figure variants={fadeUp}>
                <Shot
                  src={`${W}/identity-3.webp`}
                  alt={tr("The build logo on carbon, coral, graphite and bone backgrounds, and over a photo")}
                  width={1920}
                  height={1081}
                />
                <Caption>{tr("The logo on Carbón, Coral, Grafito and Hueso, and over a photo.")}</Caption>
              </motion.figure>
            </Reveal>
          </div>

          {/* 04 Color and type */}
          <div className="mt-24 md:mt-32">
            <Chapter index="04" title={tr("Color and type")}>
              <p>
                {tr("Carbón and Hueso cover almost everything, in letters and backgrounds. Grafito is for secondary dark backgrounds. Coral goes only on the dot, and we use it sparingly. The typeface is Urbanist.")}
              </p>
            </Chapter>

            <Reveal className="mt-12 space-y-10" stagger={0.08}>
              <motion.figure variants={fadeUp}>
                <Shot
                  src={`${W}/identity-6.webp`}
                  alt={tr("Color palette with proportions: Carbón 50%, Hueso 35%, Grafito 10%, Coral 5%")}
                  width={1920}
                  height={1081}
                />
                <Caption>{tr("The four colors and how much of each one to use.")}</Caption>
              </motion.figure>
              <motion.figure variants={fadeUp}>
                <Shot
                  src={`${W}/identity-7.webp`}
                  alt={tr("The Urbanist typeface with its alphabet and how it is used for titles, subtitles and text")}
                  width={1920}
                  height={1081}
                />
                <Caption>{tr("Urbanist for titles, subtitles and text.")}</Caption>
              </motion.figure>
            </Reveal>
          </div>

          {/* 05 Sales presentation */}
          <div className="mt-24 md:mt-32">
            <Chapter index="05" title={tr("The sales presentation")}>
              <p>
                {tr("build already had a sales presentation. We kept its content and redesigned it with the new identity, and added a page with the \"we build\" lines.")}
              </p>
            </Chapter>

            <div className="mt-12 space-y-14">
              {deckPairs.map((p) => (
                <Reveal key={p.after} stagger={0.08}>
                  <motion.figure variants={fadeUp}>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div>
                        <Tag tone="before">{tr("Before")}</Tag>
                        <Shot src={p.before} alt={tr("Page of the old sales presentation")} width={1600} height={900} />
                      </div>
                      <div>
                        <Tag tone="after">{tr("After")}</Tag>
                        <Shot src={p.after} alt={tr("The same page in the new sales presentation")} width={1600} height={901} />
                      </div>
                    </div>
                    <Caption>{tr(p.caption)}</Caption>
                  </motion.figure>
                </Reveal>
              ))}

              <Reveal stagger={0.08}>
                <motion.figure variants={fadeUp}>
                  <Tag tone="after">{tr("New page")}</Tag>
                  <Shot
                    src={`${W}/deck-new-5.webp`}
                    alt={tr("Sales presentation page with the lines we build structures, spaces, events, stands and brands, next to photos of stands")}
                    width={1600}
                    height={901}
                  />
                  <Caption>{tr("The \"we build\" lines next to photos of their stands.")}</Caption>
                </motion.figure>
              </Reveal>
            </div>
          </div>

          {/* 06 Brand video */}
          <div className="mt-24 md:mt-32">
            <Chapter index="06" title={tr("The brand video")}>
              <p>
                {tr("A 64-second video we made in the new identity: construction, design, events and the \"we build\" lines, ending on the logo.")}
              </p>
            </Chapter>

            <Reveal className="mt-12">
              <motion.figure variants={fadeUp}>
                <div
                  className="overflow-hidden rounded-[calc(var(--radius)+12px)] border border-white/10 shadow-[var(--shadow-card)]"
                  style={{ backgroundColor: CARBON }}
                >
                  <LazyVideo
                    src={`${W}/brand-video.mp4`}
                    poster={`${W}/brand-video-poster.webp`}
                    label={tr("build brand video")}
                    className="aspect-video w-full object-cover"
                    controls
                  />
                </div>
                <Caption>{tr("The brand video, made by Tango Studio.")}</Caption>
              </motion.figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What changed */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-6 py-20 md:grid md:grid-cols-12 md:gap-12 md:px-10 md:py-28">
          <Reveal className="md:col-span-5" stagger={0.08}>
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl"
            >
              {tr("What changed")}
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {tr("build now has a logo and a visual system that show the design side of the company, and a sales presentation that already uses them.")}
            </motion.p>
          </Reveal>
          <Reveal className="mt-10 md:col-span-7 md:mt-0" stagger={0.06}>
            <motion.ul variants={fadeUp} className="divide-y divide-border border-y border-border">
              {delivered.map((d) => (
                <li key={d} className="py-4 text-base text-foreground md:text-lg">
                  {tr(d)}
                </li>
              ))}
            </motion.ul>
          </Reveal>
        </div>
      </section>

      <NextProject current="build" />
    </main>
  );
}
