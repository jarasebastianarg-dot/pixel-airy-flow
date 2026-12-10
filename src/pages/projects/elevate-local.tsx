import { LocalLink } from "@/components/LocalLink";
import { LanguageToggle } from "@/components/LanguageToggle";
import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { useTr } from "@/i18n/projectTranslate";
import { NextProject, useCaseLabel } from "@/components/case/NextProject";
import { LazyVideo } from "@/components/case/LazyVideo";
import { ArrowLeft } from "lucide-react";

import elHorizontalDark from "@/assets/elevate-local/el-horizontal-dark.png.asset.json";
import elHorizontalLight from "@/assets/elevate-local/el-horizontal-light.png.asset.json";
import elStackedDark from "@/assets/elevate-local/el-stacked-dark.png.asset.json";
import elMediaLight from "@/assets/elevate-local/el-media-light.png.asset.json";
import elIsoDark from "@/assets/elevate-local/el-iso-dark.png.asset.json";

const OBSIDIAN = "#1E1A17";
const LIMESTONE = "#F0EFEB";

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
  return (
    <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</figcaption>
  );
}

/** A logo file shown on a flat brand-color background. */
function LogoPlate({
  src,
  alt,
  tone,
  aspect,
  eager = false,
  padding = "p-10 md:p-16",
}: {
  src: string;
  alt: string;
  tone: "light" | "dark";
  aspect: string;
  eager?: boolean;
  padding?: string;
}) {
  return (
    <div
      className={`relative w-full ${aspect} overflow-hidden rounded-[calc(var(--radius)+18px)] border shadow-[var(--shadow-card)] ${
        tone === "dark" ? "border-white/10" : "border-border"
      }`}
      style={{ backgroundColor: tone === "dark" ? OBSIDIAN : LIMESTONE }}
    >
      <div className={`absolute inset-0 flex items-center justify-center ${padding}`}>
        <img
          src={src}
          alt={alt}
          className="max-h-full max-w-full object-contain"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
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

const palette = [
  { name: "Matte Obsidian", hex: "#1E1A17", role: "Primary CTA · Authority", dark: true },
  { name: "Limestone", hex: "#F0EFEB", role: "Canvas · Editorial paper", dark: false },
  { name: "Sand", hex: "#A39B92", role: "Inactive states · Dividers", dark: false },
  { name: "Cement", hex: "#E3E1DC", role: "Cards · Table structure", dark: false },
];

const delivered = [
  "Logo system: horizontal, stacked, monogram and isotype, for light and dark backgrounds",
  "Four-color palette with its values and roles",
  "Geomanist type system for headlines and body text",
  "Logo reveal animation",
  "Usage guidelines",
];

export function ElevateLocalProject() {
  const { tr } = useTr();
  const caseLabel = useCaseLabel("elevate-local");

  const meta = [
    { label: "Role", value: "Brand identity designer" },
    { label: "Year", value: "2025" },
    { label: "Scope", value: "Logo, color, type, motion" },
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

      {/* Hero */}
      <section>
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24">
          <Reveal stagger={0.1}>
            <motion.div variants={fadeUp}>
              <SectionLabel>Elevate Local</SectionLabel>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="mt-6 max-w-4xl text-4xl font-bold leading-[1.04] tracking-tight md:text-6xl"
            >
              {tr("A new marketing agency went from an idea to a logo and an identity it can use")}
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {tr("Elevate Local was one person opening a marketing agency for medical clinics in Europe. I designed the logo and the identity behind it: the logo versions, colors, type and a short logo reveal.")}
            </motion.p>
            <motion.dl
              variants={fadeUp}
              className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-3"
            >
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                    {tr(m.label)}
                  </dt>
                  <dd className="mt-2 text-base font-semibold text-foreground">{tr(m.value)}</dd>
                </div>
              ))}
            </motion.dl>
          </Reveal>

          <Reveal className="mt-14">
            <motion.figure variants={fadeUp}>
              <LogoPlate
                src={elHorizontalLight.url}
                alt={tr("Elevate Local horizontal logotype, light on dark")}
                tone="dark"
                aspect="aspect-[16/10] md:aspect-[16/8]"
                padding="p-12 md:p-28"
                eager
              />
              <Caption>{tr("The primary logo in Limestone on Matte Obsidian.")}</Caption>
            </motion.figure>
          </Reveal>
        </div>
      </section>

      {/* The situation */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-6 py-20 md:grid md:grid-cols-12 md:gap-12 md:px-10 md:py-28">
          <Reveal className="md:col-span-4" stagger={0.08}>
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl"
            >
              {tr("The situation")}
            </motion.h2>
          </Reveal>
          <Reveal className="mt-8 md:col-span-8 md:mt-0" stagger={0.08}>
            <motion.p
              variants={fadeUp}
              className="text-lg leading-relaxed text-foreground/85 md:text-xl"
            >
              {tr("The founder had the idea for the agency and no visual identity yet. The agency sells to clinic directors, and in healthcare people want to trust a supplier before they hire it. So the brand had to look calm and professional and still read as a modern marketing team.")}
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {tr("We worked fully remote, in different time zones. I presented each round in a Loom video explaining my choices, and the client replied with feedback on their own time.")}
            </motion.p>
          </Reveal>
        </div>
      </section>

      {/* What I did */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <Reveal stagger={0.08}>
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl"
            >
              {tr("What I did")}
            </motion.h2>
          </Reveal>

          {/* 01 Logo */}
          <div className="mt-16">
            <Chapter index="01" title={tr("The logo and its versions")}>
              <p>
                {tr("I sketched a few directions with clinic directors in mind, and we chose one together. I refined it over a few rounds of feedback. The logotype uses a center dot as a pause between the two words, and a wider E works as the isotype on its own.")}
              </p>
              <p>
                {tr("Then I drew the logo as a system, so each format has a version that fits: horizontal, stacked, an E·L monogram and the isotype, each in dark and light.")}
              </p>
            </Chapter>

            <Reveal className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2" stagger={0.08}>
              <motion.figure variants={fadeUp}>
                <LogoPlate
                  src={elHorizontalDark.url}
                  alt={tr("Elevate Local horizontal logotype, dark on light")}
                  tone="light"
                  aspect="aspect-[4/3]"
                />
                <Caption>{tr("Horizontal logo, Matte Obsidian on Limestone.")}</Caption>
              </motion.figure>
              <motion.figure variants={fadeUp}>
                <LogoPlate
                  src={elStackedDark.url}
                  alt={tr("Elevate Local stacked logotype")}
                  tone="light"
                  aspect="aspect-[4/3]"
                />
                <Caption>{tr("Stacked version for square formats like social avatars.")}</Caption>
              </motion.figure>
              <motion.figure variants={fadeUp}>
                <LogoPlate
                  src={elMediaLight.url}
                  alt={tr("Elevate Local E·L monogram")}
                  tone="dark"
                  aspect="aspect-[4/3]"
                  padding="p-16 md:p-24"
                />
                <Caption>{tr("E·L monogram for small sizes. Minimum size 46px.")}</Caption>
              </motion.figure>
              <motion.figure variants={fadeUp}>
                <LogoPlate
                  src={elIsoDark.url}
                  alt={tr("Elevate Local isotype, the E")}
                  tone="light"
                  aspect="aspect-[4/3]"
                  padding="p-16 md:p-24"
                />
                <Caption>{tr("The isotype: a wider E that stays recognizable at any size.")}</Caption>
              </motion.figure>
            </Reveal>
          </div>

          {/* 02 Color and type */}
          <div className="mt-24 md:mt-32">
            <Chapter index="02" title={tr("Color and type")}>
              <p>
                {tr("The palette is four neutrals taken from stone and heavy paper. I chose them because they feel clean and calm, which suits a brand that works with clinics.")}
              </p>
              <p>
                {tr("For type I used one family, Geomanist. Ultra is for headlines and Medium for subheads and body text. It stays clear in long texts on screen.")}
              </p>
            </Chapter>

            <Reveal className="mt-12">
              <motion.figure variants={fadeUp}>
                <div className="grid grid-cols-1 overflow-hidden rounded-[calc(var(--radius)+18px)] border border-border bg-card shadow-[var(--shadow-card)] lg:grid-cols-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:col-span-3">
                    {palette.map((c) => (
                      <div
                        key={c.name}
                        className="flex min-h-[12rem] flex-col justify-end p-5 md:min-h-[22rem]"
                        style={{ backgroundColor: c.hex }}
                      >
                        <div className={c.dark ? "text-white" : "text-[#1E1A17]"}>
                          <div className="text-sm font-bold">{tr(c.name)}</div>
                          <div className="mt-1 font-mono text-[0.65rem] font-semibold tracking-[0.14em] opacity-70">
                            {c.hex}
                          </div>
                          <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] opacity-60">
                            {tr(c.role)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col justify-between gap-8 p-8 md:p-10 lg:col-span-2">
                    <div>
                      <div className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                        Geomanist · Ultra
                      </div>
                      <div className="mt-3 text-[4rem] font-black leading-[0.95] tracking-[-0.04em] text-foreground md:text-[5rem]">
                        Aa
                      </div>
                    </div>
                    <div className="border-t border-border pt-6">
                      <div className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                        Geomanist · Medium
                      </div>
                      <p className="mt-3 text-lg font-medium leading-snug text-foreground">
                        {tr("Marketing for medical clinics across Europe.")}
                      </p>
                    </div>
                  </div>
                </div>
                <Caption>{tr("The four colors with their roles, and the two Geomanist weights.")}</Caption>
              </motion.figure>
            </Reveal>
          </div>

          {/* 03 Motion */}
          <div className="mt-24 md:mt-32">
            <Chapter index="03" title={tr("The logo reveal")}>
              <p>
                {tr("I also designed and animated a short logo reveal on Matte Obsidian, so the brand has a moving version of the logo too.")}
              </p>
            </Chapter>

            <Reveal className="mt-12">
              <motion.figure variants={fadeUp}>
                <div className="overflow-hidden rounded-[calc(var(--radius)+18px)] border border-white/10 shadow-[var(--shadow-card)]" style={{ backgroundColor: OBSIDIAN }}>
                  <LazyVideo
                    src="/work/elevate/elevate-logo-reveal.mp4"
                    poster="/work/elevate/elevate-logo-reveal-poster.webp"
                    label={tr("Elevate Local logo reveal animation")}
                    className="aspect-video w-full object-cover"
                    controls
                  />
                </div>
                <Caption>{tr("The logo reveal. Motion designed by me.")}</Caption>
              </motion.figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What the client got */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-6xl px-6 py-20 md:grid md:grid-cols-12 md:gap-12 md:px-10 md:py-28">
          <Reveal className="md:col-span-5" stagger={0.08}>
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold leading-[1.05] tracking-tight md:text-5xl"
            >
              {tr("What the client got")}
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {tr("The founder now has an identity that is ready to use. With the files and the guidelines, the website, decks and ads can all apply the brand the same way, on light or dark backgrounds.")}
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

      <NextProject current="elevate-local" />
    </main>
  );
}
