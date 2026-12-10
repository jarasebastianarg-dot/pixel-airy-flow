import { LocalLink } from "@/components/LocalLink";
import { LanguageToggle } from "@/components/LanguageToggle";
import { AnimatePresence, MotionConfig, motion, useInView, type Variants } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTr } from "@/i18n/projectTranslate";
import { NextProject, useCaseLabel } from "@/components/case/NextProject";
import { LazyVideo } from "@/components/case/LazyVideo";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";

const A = "/work/xtendo";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const manualPages = [
  { src: "manual-p04.webp", cap: "Logo versions for dark and light backgrounds" },
  { src: "manual-p13.webp", cap: "Color palette, with values for screen and print" },
  { src: "manual-p18.webp", cap: "Manrope, the one typeface, and its weights" },
  { src: "manual-p34.webp", cap: "Cards for the website" },
];

type Shot = { src: string; cap: string; fit?: "cover" | "contain" };

const marketingPieces: Shot[] = [
  { src: "post-frontline.webp", cap: "Webinar piece co-branded with Frontline", fit: "contain" },
  { src: "xtendo-infographic.webp", cap: "Infographic on collections, for LinkedIn", fit: "contain" },
  { src: "xtendo-blog-post.webp", cap: "Blog article layout", fit: "contain" },
];

const socialPieces: Shot[] = [
  { src: "xtendo-tpl-hiring.webp", cap: "Job posting template" },
  { src: "xtendo-tpl-carousel-1.webp", cap: "Carousel template, slide 1" },
  { src: "xtendo-tpl-carousel-2.webp", cap: "Carousel template, slide 2" },
  { src: "xtendo-tpl-carousel-3.webp", cap: "Carousel template, slide 3" },
];

const internalPieces: Shot[] = [
  { src: "xtendo-internal-welcome.webp", cap: "Welcome announcement for new hires" },
  { src: "xtendo-internal-birthday.webp", cap: "Birthday announcement" },
  { src: "xtendo-tpl-videocall.webp", cap: "Video call background" },
  { src: "business-cards.webp", cap: "Business cards, light and dark", fit: "contain" },
];

const talentPages = [
  { src: "talent-p1.webp", cap: "Manual cover" },
  { src: "talent-p2.webp", cap: "Logo system" },
  { src: "talent-p3.webp", cap: "Allowed and forbidden backgrounds" },
];

const LANDINGS = [
  { url: "https://recursos.xtendo.global/webinar-picos-de-demanda", label: "Peaks in demand webinar", lang: "ES" },
  { url: "https://recursos.xtendo.global/pt-br/webinar-vendas-modernas-22-outubro", label: "Vendas Modernas webinar", lang: "PT" },
];

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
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
      <span className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-accent-1">{children}</span>
    </div>
  );
}

/* Chapter header: short heading and a few sentences */
function Header({ title, children }: { title: string; children?: React.ReactNode }) {
  const { tr } = useTr();
  return (
    <Reveal className="max-w-3xl">
      <motion.h2 variants={fadeUp} className="text-3xl font-bold leading-[1.05] tracking-tight [text-wrap:balance] md:text-5xl">
        {tr(title)}
      </motion.h2>
      {children ? (
        <motion.div variants={fadeUp} className="mt-6 max-w-[65ch] space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          {children}
        </motion.div>
      ) : null}
    </Reveal>
  );
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">{children}</p>;
}

/* One clickable image with its caption. Opens the lightbox on the whole group. */
function ShotTile({
  shot,
  ratio,
  onOpen,
}: {
  shot: Shot;
  ratio: string;
  onOpen: () => void;
}) {
  const { tr } = useTr();
  const contain = shot.fit === "contain";
  return (
    <figure className="min-w-0">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${tr("Open")}: ${tr(shot.cap)}`}
        className={`block w-full overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1 ${contain ? "bg-secondary/60 p-[6%]" : "bg-card"}`}
      >
        <img
          src={`${A}/${shot.src}`}
          alt={tr(shot.cap)}
          loading="lazy"
          className={`${ratio} w-full ${contain ? "object-contain" : "object-cover"}`}
        />
      </button>
      <figcaption className="mt-3 text-sm leading-snug text-muted-foreground">{tr(shot.cap)}</figcaption>
    </figure>
  );
}

/* Lightbox for one image or a small set of pages */
function Viewer({
  pages,
  title,
  start = 0,
  onClose,
}: {
  pages: string[] | null;
  title: string;
  start?: number;
  onClose: () => void;
}) {
  const { tr } = useTr();
  const [i, setI] = useState(start);
  useEffect(() => setI(start), [pages, start]);
  const n = pages?.length ?? 0;
  const go = useCallback((d: number) => setI((v) => (n ? (v + d + n) % n : 0)), [n]);
  useEffect(() => {
    if (!pages) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [pages, onClose, go]);

  return (
    <AnimatePresence>
      {pages ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col bg-foreground/90 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 text-background md:px-8" onClick={(e) => e.stopPropagation()}>
            <p className="min-w-0 truncate text-sm font-semibold">
              {title}
              {n > 1 ? <span className="ml-3 font-normal tabular-nums text-background/60">{i + 1} / {n}</span> : null}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label={tr("Close preview")}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-background text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-20" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={pages[i]}
                src={`${A}/${pages[i]}`}
                alt={`${title}${n > 1 ? `, ${i + 1}` : ""}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
              />
            </AnimatePresence>
            {n > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={tr("Previous")}
                  className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground md:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={tr("Next")}
                  className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground md:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/* A frame that holds a long screenshot. It scrolls by itself on hover; on touch you scroll it. */
function ScrollShot({ src, alt, className, chrome }: { src: string; alt: string; className?: string; chrome: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);
  const stop = () => {
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = null;
  };
  const start = () => {
    if (!box.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stop();
    const tick = () => {
      const el = box.current;
      if (!el) return;
      if (el.scrollTop >= el.scrollHeight - el.clientHeight - 1) return stop();
      el.scrollTop += 2.2;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  useEffect(() => stop, []);
  return (
    <div
      className={`flex flex-col overflow-hidden rounded-[1.4rem] border border-border bg-card shadow-[var(--shadow-card-hover)] ${className ?? ""}`}
      onMouseEnter={start}
      onMouseLeave={stop}
    >
      {chrome}
      <div
        ref={box}
        className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin]"
        onWheel={stop}
        onTouchStart={stop}
        tabIndex={0}
        aria-label={alt}
      >
        <img src={src} alt={alt} loading="lazy" className="block w-full" />
      </div>
    </div>
  );
}

function BrowserChrome({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-border bg-secondary/60 px-4 py-3">
      <span className="flex gap-1.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
      </span>
      <span className="min-w-0 flex-1 truncate rounded-full bg-background px-3 py-1 font-mono text-[0.65rem] text-muted-foreground">{url}</span>
    </div>
  );
}

function MailChrome({ subject }: { subject: string }) {
  const { tr } = useTr();
  return (
    <div className="border-b border-border bg-secondary/60 px-4 py-3">
      <p className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{tr("Inbox")}</p>
      <p className="mt-1 truncate text-sm font-semibold">{subject}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function XtendoProject() {
  const { tr } = useTr();
  const caseLabel = useCaseLabel("xtendo-global");
  const [view, setView] = useState<{ pages: string[]; title: string; start: number } | null>(null);
  const open = useCallback((pages: string[], title: string, start = 0) => setView({ pages, title, start }), []);
  const close = useCallback(() => setView(null), []);
  const openGroup = (shots: Shot[], title: string, k: number) => open(shots.map((s) => s.src), tr(title), k);

  const section = "mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28";

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full overflow-x-clip bg-background text-foreground">
        <Viewer pages={view?.pages ?? null} title={view?.title ?? ""} start={view?.start ?? 0} onClose={close} />

        {/* Top bar */}
        <div className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
            <LocalLink to="/" className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-accent-1">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              {tr("Back to portfolio")}
            </LocalLink>
            <div className="flex items-center gap-3">
              <span className="hidden font-mono text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground sm:inline">
                {caseLabel}
              </span>
              <LanguageToggle />
            </div>
          </div>
        </div>

        {/* ------------------------------------------------ HERO */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_-10%,oklch(0.72_0.18_45_/_0.18),transparent_55%),radial-gradient(circle_at_90%_10%,oklch(0.7_0.19_25_/_0.15),transparent_60%)]"
          />
          <div className="mx-auto max-w-6xl px-6 pb-12 pt-14 md:px-10 md:pb-16 md:pt-20">
            <SectionLabel>Xtendo Global</SectionLabel>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.04] tracking-tight [text-wrap:balance] md:text-6xl">
              {tr("One brand system for 1,700+ people in 9 countries")}
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {tr(
                "I joined Xtendo halfway through its rebrand. I expanded the brand manual to 45 pages with the CEO and turned it into more than 15 templates that sales, marketing, HR and internal communications now share.",
              )}
            </p>
            <dl className="mt-10 grid max-w-4xl gap-6 border-t border-border pt-6 sm:grid-cols-[1fr_auto_1.6fr] sm:gap-10">
              <div>
                <dt className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">{tr("Role")}</dt>
                <dd className="mt-2 text-sm font-semibold leading-snug">Brand & Design Strategy Lead</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">{tr("Year")}</dt>
                <dd className="mt-2 text-sm font-semibold leading-snug">2026</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">{tr("Scope")}</dt>
                <dd className="mt-2 text-sm font-semibold leading-snug">
                  {tr("Brand manual, templates, Talent Solutions sub-brand, HubSpot landing pages and emails, motion")}
                </dd>
              </div>
            </dl>
          </div>
          <div className="mx-auto max-w-6xl px-6 pb-20 md:px-10 md:pb-28">
            <figure className="overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-card-hover)]">
              <img
                src={`${A}/xtendo-cover.webp`}
                alt={tr("The Xtendo Global logo next to pages of the brand manual")}
                width={1600}
                height={1000}
                className="aspect-[16/10] w-full object-cover"
              />
            </figure>
          </div>
        </section>

        {/* ------------------------------------------------ THE SITUATION */}
        <section className="border-t border-border/60">
          <div className={section}>
            <Header title="A new logo, and a manual with only colors and fonts">
              <p>
                {tr(
                  "Xtendo Global is a B2B outsourcing and customer experience company with more than 1,700 employees in 9 countries. An outside agency designed the new logo and delivered a basic brand manual: the colors and the fonts, and little else.",
                )}
              </p>
              <p>
                {tr(
                  "That was too thin for a company this size. There were no rules for slides, posts, job ads or emails, so each team made its own. Xtendo needed a look that held up on every platform and helped bring in leads.",
                )}
              </p>
            </Header>
          </div>
        </section>

        {/* ------------------------------------------------ 01 MANUAL */}
        <section className="border-t border-border/60 bg-secondary/30">
          <div className={section}>
            <Header title="I rewrote the manual with the CEO">
              <p>
                {tr(
                  "I expanded and adjusted the agency's manual and wrote the new version with the CEO. It now covers logo use, color, type, photography, tone of voice, web, social media and co-branding in 45 pages. Four of them are below.",
                )}
              </p>
            </Header>
            <Reveal className="mt-12 grid gap-6 sm:grid-cols-2">
              {manualPages.map((p, k) => (
                <motion.div key={p.src} variants={fadeUp}>
                  <ShotTile
                    shot={p}
                    ratio="aspect-[16/9]"
                    onOpen={() => openGroup(manualPages, "Brand manual", k)}
                  />
                </motion.div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------ 02 TEMPLATES */}
        <section className="border-t border-border/60">
          <div className={section}>
            <Header title="Then I turned it into templates">
              <p>
                {tr(
                  "I built more than 15 templates on top of the manual: sales decks, internal decks, client presentations, job posts, internal announcements and social media. Teams change the text and keep the layout, the colors and the type.",
                )}
              </p>
              <p>
                {tr(
                  "For my design team I built a design system in Claude, so they can make on-brand pieces with AI. Pieces used to take a long time, came out poor and went through many rounds of feedback, and the system is there to make them faster and better. Other areas got Canva templates: they swap in their content and the piece already has the brand applied.",
                )}
              </p>
            </Header>

            <div className="mt-14 space-y-14">
              <div>
                <GroupLabel>{tr("Marketing and events")}</GroupLabel>
                <Reveal className="mt-5 grid gap-6 sm:grid-cols-3">
                  {marketingPieces.map((s, k) => (
                    <motion.div key={s.src} variants={fadeUp}>
                      <ShotTile shot={s} ratio="aspect-square" onOpen={() => openGroup(marketingPieces, "Marketing and events", k)} />
                    </motion.div>
                  ))}
                </Reveal>
              </div>

              <div>
                <GroupLabel>{tr("Social media and hiring")}</GroupLabel>
                <Reveal className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
                  {socialPieces.map((s, k) => (
                    <motion.button
                      key={s.src}
                      variants={fadeUp}
                      type="button"
                      onClick={() => openGroup(socialPieces, "Social media and hiring", k)}
                      aria-label={`${tr("Open")}: ${tr(s.cap)}`}
                      className="block overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1"
                    >
                      <img src={`${A}/${s.src}`} alt={tr(s.cap)} loading="lazy" width={900} height={900} className="aspect-square w-full object-cover" />
                    </motion.button>
                  ))}
                </Reveal>
                <div className="mt-3 grid grid-cols-2 gap-4 text-sm leading-snug text-muted-foreground md:grid-cols-4 md:gap-6">
                  <p>{tr("Job posting template")}</p>
                  <p className="md:col-span-3">{tr("Carousel template in three slides: the problem, the solution, the result")}</p>
                </div>
              </div>

              <div>
                <GroupLabel>{tr("Internal communications and everyday pieces")}</GroupLabel>
                <Reveal className="mt-5 grid gap-6 sm:grid-cols-2">
                  {internalPieces.map((s, k) => (
                    <motion.div key={s.src} variants={fadeUp}>
                      <ShotTile shot={s} ratio="aspect-[16/9]" onOpen={() => openGroup(internalPieces, "Internal communications and everyday pieces", k)} />
                    </motion.div>
                  ))}
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ 03 TALENT SOLUTIONS */}
        <section className="border-t border-border/60 bg-secondary/30">
          <div className={section}>
            <Header title="An identity for Talent Solutions">
              <p>
                {tr(
                  "Talent Solutions is Xtendo's recruiting service, and it needed an identity of its own, separate from the main brand. I designed the logo and the isotype and wrote a 9-page manual for it. Three of the pages are below.",
                )}
              </p>
            </Header>
            <Reveal className="mt-12 grid gap-6 lg:grid-cols-2">
              <motion.figure variants={fadeUp} className="min-w-0">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-white shadow-[var(--shadow-card)]">
                  <div className="absolute inset-y-0 left-0 right-[30%] flex items-center justify-center">
                    <img src={`${A}/talent-logo.webp`} alt={tr("Talent Solutions logo")} loading="lazy" width={500} height={300} className="w-[72%]" />
                  </div>
                  <div className="absolute inset-y-0 right-0 flex w-[30%] items-center justify-center bg-[#00B2F3]">
                    <img src={`${A}/talent-isotype.webp`} alt={tr("Talent Solutions isotype")} loading="lazy" width={122} height={120} className="w-[36%] min-w-[40px]" />
                  </div>
                </div>
                <figcaption className="mt-3 text-sm leading-snug text-muted-foreground">{tr("The logo and the isotype")}</figcaption>
              </motion.figure>
              {talentPages.map((p, k) => (
                <motion.div key={p.src} variants={fadeUp}>
                  <ShotTile shot={p} ratio="aspect-[16/9]" onOpen={() => openGroup(talentPages, "Talent Solutions", k)} />
                </motion.div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------ 04 HUBSPOT */}
        <section className="border-t border-border/60">
          <div className={section}>
            <Header title="Landing pages and emails in HubSpot">
              <p>
                {tr(
                  "I built the landing pages and email campaigns in HubSpot, in Spanish and Portuguese. Most of the landings were for webinars, and those brought in good leads. I also used HubSpot email for internal communications.",
                )}
              </p>
              <p>
                {tr(
                  "The automation is simple: someone fills in the form on the landing, gets an invitation email, and gets another email after the webinar. Since I added AI to my workflow, a landing page takes me 1 day instead of 4 or 5.",
                )}
              </p>
            </Header>

            <Reveal className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <motion.figure variants={fadeUp} className="min-w-0 lg:col-span-7">
                <ScrollShot
                  src={`${A}/landing-full-nf.webp`}
                  alt={tr("Webinar landing page built in HubSpot")}
                  className="h-[30rem] md:h-[36rem]"
                  chrome={<BrowserChrome url="recursos.xtendo.global/webinar-picos-de-demanda" />}
                />
                <figcaption className="mt-3 text-sm leading-snug text-muted-foreground">
                  {tr("Landing page for the peaks in demand webinar, with the sign-up form.")}
                </figcaption>
              </motion.figure>
              <motion.figure variants={fadeUp} className="min-w-0 lg:col-span-5">
                <ScrollShot
                  src={`${A}/email-full-nf.webp`}
                  alt={tr("Invitation email built in HubSpot")}
                  className="h-[30rem] md:h-[36rem]"
                  chrome={<MailChrome subject="Cómo manejar picos de demanda" />}
                />
                <figcaption className="mt-3 text-sm leading-snug text-muted-foreground">
                  {tr("The invitation email for the same webinar. It had a 48% open rate and a 9.6% click rate, bots excluded.")}
                </figcaption>
              </motion.figure>
            </Reveal>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {LANDINGS.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-accent-1"
                >
                  <span className="font-mono text-[0.65rem] text-accent-1">{l.lang}</span>
                  {tr(l.label)}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ 05 MOTION */}
        <section className="border-t border-border/60 bg-secondary/30">
          <div className={section}>
            <Header title="A launch video, made with Claude">
              <p>{tr("The same system carries into video. For the launch of Xtendo 3.0 I wrote the script and animated it with Claude.")}</p>
            </Header>
            <Reveal className="mt-12 grid items-end gap-8 md:grid-cols-12 md:gap-10">
              <motion.figure variants={fadeUp} className="min-w-0 md:col-span-6 lg:col-span-5">
                <LazyVideo
                  src={`${A}/xtendo-motion.mp4`}
                  poster={`${A}/xtendo-motion-poster.webp`}
                  label={tr("Xtendo 3.0 launch video, 23 seconds.")}
                  className="aspect-[4/5] w-full rounded-2xl border border-border bg-foreground object-cover shadow-[var(--shadow-card-hover)]"
                />
                <figcaption className="mt-3 text-sm leading-snug text-muted-foreground">{tr("Xtendo 3.0 launch video, 23 seconds.")}</figcaption>
              </motion.figure>
              <motion.div variants={fadeUp} className="md:col-span-6 lg:col-span-7">
                <p className="max-w-[48ch] text-base leading-relaxed text-muted-foreground md:text-lg">
                  {tr("The webinar campaigns, with their landing pages, emails, social pieces and results, have a case of their own.")}
                </p>
                <LocalLink
                  to="/projects/xtendo-webinars"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground underline decoration-accent-1/50 underline-offset-4 hover:text-accent-1 hover:decoration-accent-1"
                >
                  {tr("See the webinar funnels case")}
                  <ArrowRight className="h-4 w-4" />
                </LocalLink>
              </motion.div>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------ WHAT CHANGED */}
        <section className="relative overflow-hidden border-t border-border/60 bg-foreground text-background">
          <div className="relative mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
            <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
              <Reveal className="lg:col-span-7">
                <motion.h2 variants={fadeUp} className="text-3xl font-bold leading-[1.05] tracking-tight [text-wrap:balance] md:text-5xl">
                  {tr("What changed")}
                </motion.h2>
                <motion.p variants={fadeUp} className="mt-6 text-base leading-relaxed text-background/70 md:text-lg">
                  {tr(
                    "Sales, marketing, HR and internal communications now work from the same manual and the same templates, so a sales deck and a job post look like they come from the same company, in any of the 9 countries.",
                  )}
                </motion.p>
                <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-background/70 md:text-lg">
                  {tr("The webinar landings bring in leads for the sales team, and the emails that promote them get opened.")}
                </motion.p>
              </Reveal>
              <Reveal className="grid grid-cols-2 gap-6 lg:col-span-5">
                <motion.div variants={fadeUp} className="border-t border-background/15 pt-5">
                  <p className="text-4xl font-bold tracking-tight text-accent-1 md:text-5xl">48%</p>
                  <p className="mt-2 text-sm text-background/65">{tr("Open rate on a webinar invitation email")}</p>
                </motion.div>
                <motion.div variants={fadeUp} className="border-t border-background/15 pt-5">
                  <p className="text-4xl font-bold tracking-tight text-accent-1 md:text-5xl">9.6%</p>
                  <p className="mt-2 text-sm text-background/65">{tr("Click rate on the same email")}</p>
                </motion.div>
                <motion.p variants={fadeUp} className="col-span-2 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-background/45">
                  {tr("HubSpot data, bots excluded")}
                </motion.p>
              </Reveal>
            </div>
          </div>
        </section>

        <NextProject current="xtendo-global" />
      </main>
    </MotionConfig>
  );
}
