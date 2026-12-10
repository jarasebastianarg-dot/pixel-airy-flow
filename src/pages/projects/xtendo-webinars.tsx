import { LocalLink } from "@/components/LocalLink";
import { LanguageToggle } from "@/components/LanguageToggle";
import { AnimatePresence, MotionConfig, motion, useInView, type Variants } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTr } from "@/i18n/projectTranslate";
import { NextProject, useCaseLabel } from "@/components/case/NextProject";
import { LazyVideo } from "@/components/case/LazyVideo";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";

const C = "/work/xtendo-campaigns";
const XG = "/work/xtendo";

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

type Shot = { src: string; cap: string; fit?: "cover" | "contain" };

const articlePieces: Shot[] = [
  { src: `${C}/picos-infographic.webp`, cap: "Infographic: demand multiplies in minutes" },
  { src: `${C}/picos-chart-peak.webp`, cap: "Chart: who covers each part of a peak" },
  { src: `${C}/picos-chart-ai.webp`, cap: "Chart: what AI agents handle and what people handle" },
];

const ebookPages: Shot[] = [
  { src: `${XG}/ebook-p1.webp`, cap: "Ebook cover" },
  { src: `${XG}/ebook-p2.webp`, cap: "Inside pages: the three things that change the bill" },
  { src: `${XG}/ebook-p3.webp`, cap: "Inside pages: from cost per contact to cost per resolution" },
];

const picosStats = [
  { n: "191", label: "Landing page visits" },
  { n: "46", label: "Form submissions" },
  { n: "24.1%", label: "Conversion rate" },
  { n: "24", label: "Leads" },
];

const ventasEditions = [
  {
    title: "Latin America, with Frontline",
    date: "September 16, 2026",
    stats: [
      { n: "257", label: "Visits" },
      { n: "56", label: "Submissions" },
      { n: "21.8%", label: "Conversion" },
      { n: "20", label: "Leads" },
    ],
  },
  {
    title: "Spain, with AEERC",
    date: "September 22, 2026, Contact Center Week",
    stats: [
      { n: "110", label: "Visits" },
      { n: "38", label: "Submissions" },
      { n: "34.5%", label: "Conversion" },
    ],
  },
];

const results = [
  { n: "61", label: "Leads in Xtendo's HubSpot portal" },
  { n: "24.1%", label: "Conversion on the demand peaks webinar landing" },
  { n: "34.5%", label: "Conversion on the AEERC edition, the highest of the period" },
  { n: "33.3%", label: "Conversion on the ebook landing" },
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
          src={shot.src}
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
                src={pages[i]}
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

/* Small row of real numbers, in a chapter */
function StatRow({ stats, className }: { stats: { n: string; label: string }[]; className?: string }) {
  const { tr } = useTr();
  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 ${className ?? ""}`}>
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col border-t border-border pt-4">
          <dt className="text-sm leading-snug text-muted-foreground">{tr(s.label)}</dt>
          <dd className="order-first text-3xl font-bold tracking-tight tabular-nums md:text-4xl">{tr(s.n)}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function XtendoWebinarsProject() {
  const { tr } = useTr();
  const caseLabel = useCaseLabel("xtendo-webinars");
  const [view, setView] = useState<{ pages: string[]; title: string; start: number } | null>(null);
  const open = useCallback((pages: string[], title: string, start = 0) => setView({ pages, title, start }), []);
  const close = useCallback(() => setView(null), []);
  const openGroup = (shots: Shot[], title: string, k: number) => open(shots.map((s) => s.src), tr(title), k);

  const section = "mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28";
  const cap = "mt-3 text-sm leading-snug text-muted-foreground";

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
              {tr("Webinar campaigns that bring in leads for Xtendo")}
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {tr(
                "Marketing gave me a topic and a script or a deck. I turned each one into a full campaign in Xtendo's look: the HubSpot landing page, the emails, the social posts and, after the event, the edited recording and the shorts.",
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
                  {tr("HubSpot landing pages and emails, social campaigns, video editing, ebook design")}
                </dd>
              </div>
            </dl>
          </div>
          <div className="mx-auto max-w-6xl px-6 pb-20 md:px-10 md:pb-28">
            <figure className="overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card-hover)]">
              <BrowserChrome url="recursos.xtendo.global/webinar-picos-de-demanda" />
              <img
                src={`${C}/picos-landing-cover.webp`}
                alt={tr("The HubSpot landing page for the demand peaks webinar, with the sign-up form")}
                width={1600}
                height={1000}
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </figure>
          </div>
        </section>

        {/* ------------------------------------------------ THE SITUATION */}
        <section className="border-t border-border/60">
          <div className={section}>
            <Header title="Webinars with partners, and a script to start from">
              <p>
                {tr(
                  "Xtendo Global sells outsourcing and customer experience services to other companies, so marketing has to bring in leads for the sales team. A good part of them come from webinars, often run with partners like Frontline or AEERC.",
                )}
              </p>
              <p>
                {tr(
                  "For each webinar, marketing or the business gave me the topic and a script or the presentation. My job was to turn that into a campaign people would sign up for.",
                )}
              </p>
            </Header>
          </div>
        </section>

        {/* ------------------------------------------------ 01 FUNNEL */}
        <section className="border-t border-border/60 bg-secondary/30">
          <div className={section}>
            <Header title="One funnel, from the first post to the shorts">
              <p>
                {tr(
                  "Every webinar followed the same path: posts and videos on social media, a HubSpot landing page with a form, an invitation email, the webinar, a follow-up email with the recording, and then an article and shorts cut from the session.",
                )}
              </p>
              <p>{tr("I designed and built every step, and I edited the recordings myself.")}</p>
            </Header>

            <Reveal className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <motion.figure variants={fadeUp} className="min-w-0 lg:col-span-7">
                <ScrollShot
                  src={`${C}/picos-landing-nf.webp`}
                  alt={tr("Webinar landing page built in HubSpot")}
                  className="h-[30rem] md:h-[36rem]"
                  chrome={<BrowserChrome url="recursos.xtendo.global/webinar-picos-de-demanda" />}
                />
                <figcaption className={cap}>{tr("The landing page for the demand peaks webinar. Hover or scroll to see all of it.")}</figcaption>
              </motion.figure>
              <motion.figure variants={fadeUp} className="min-w-0 lg:col-span-5">
                <ScrollShot
                  src={`${XG}/email-full-nf.webp`}
                  alt={tr("Invitation email built in HubSpot")}
                  className="h-[30rem] md:h-[36rem]"
                  chrome={<MailChrome subject="Cómo manejar picos de demanda" />}
                />
                <figcaption className={cap}>{tr("The invitation email for the same webinar, also built in HubSpot.")}</figcaption>
              </motion.figure>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------ 02 DEMAND PEAKS */}
        <section className="border-t border-border/60">
          <div className={section}>
            <Header title="Planning for demand peaks">
              <p>
                {tr(
                  "Xtendo's innovation lead and an operations manager from a delivery company talked on Zoom about how to plan for demand peaks. The landing page brought in 24 leads, more than any other landing between August and December.",
                )}
              </p>
              <p>
                {tr(
                  "After the webinar I designed an article for AEERC, \"Cuando llega el pico\", with its cover, an infographic and two charts, and cut shorts from the recording for LinkedIn and YouTube.",
                )}
              </p>
            </Header>

            <Reveal>
              <motion.div variants={fadeUp}>
                <StatRow stats={picosStats} className="mt-12 max-w-4xl" />
              </motion.div>
            </Reveal>

            <Reveal className="mt-14">
              <motion.figure variants={fadeUp} className="min-w-0">
                <button
                  type="button"
                  onClick={() => open([`${C}/picos-article-cover.webp`], tr("Cover of the article for AEERC"))}
                  aria-label={`${tr("Open")}: ${tr("Cover of the article for AEERC")}`}
                  className="block w-full overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1"
                >
                  <img
                    src={`${C}/picos-article-cover.webp`}
                    alt={tr("Cover of the article for AEERC")}
                    loading="lazy"
                    width={1600}
                    height={900}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </button>
                <figcaption className={cap}>{tr("Cover of the article for AEERC.")}</figcaption>
              </motion.figure>
            </Reveal>

            <Reveal className="mt-6 grid gap-6 sm:grid-cols-3">
              {articlePieces.map((s, k) => (
                <motion.div key={s.src} variants={fadeUp}>
                  <ShotTile shot={s} ratio="aspect-[4/5]" onOpen={() => openGroup(articlePieces, "Article for AEERC", k)} />
                </motion.div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------ 03 VENTAS INTELIGENTES */}
        <section className="border-t border-border/60 bg-secondary/30">
          <div className={section}>
            <Header title="Ventas Inteligentes, in two markets">
              <p>
                {tr(
                  "Ventas Inteligentes y Automatización was one campaign that ran twice. The first edition, with Frontline, was for Latin America. The second was for Spain, as part of AEERC's Contact Center Week. I adapted the same campaign to each partner and each market.",
                )}
              </p>
              <p>{tr("For the Spanish edition I also made a demo video of the Copiloto Comercial, Xtendo's sales copilot.")}</p>
            </Header>

            <Reveal className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <motion.div variants={fadeUp} className="min-w-0 lg:col-span-5">
                <ShotTile
                  shot={{ src: `${C}/ventas-frontline-solution.webp`, cap: "Webinar piece co-branded with Frontline, for the Latin American edition" }}
                  ratio="aspect-[4/5]"
                  onOpen={() => open([`${C}/ventas-frontline-solution.webp`], tr("Webinar piece co-branded with Frontline, for the Latin American edition"))}
                />
              </motion.div>
              <motion.figure variants={fadeUp} className="min-w-0 lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-border bg-foreground shadow-[var(--shadow-card)]">
                  <LazyVideo
                    src={`${C}/ventas-demo.mp4`}
                    poster={`${C}/ventas-demo-poster.webp`}
                    label={tr("Demo video of the Copiloto Comercial")}
                    controls
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <figcaption className={cap}>
                  {tr("Demo of the Copiloto Comercial for the AEERC edition, 49 seconds. The customer data in it is made up.")}
                </figcaption>
              </motion.figure>
            </Reveal>

            <Reveal className="mt-14 grid gap-6 md:grid-cols-2">
              {ventasEditions.map((e) => (
                <motion.div key={e.title} variants={fadeUp} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] md:p-8">
                  <p className="text-lg font-semibold">{tr(e.title)}</p>
                  <p className="mt-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{tr(e.date)}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                    {e.stats.map((s) => (
                      <div key={s.label} className="flex flex-col">
                        <dt className="text-sm text-muted-foreground">{tr(s.label)}</dt>
                        <dd className="order-first text-2xl font-bold tracking-tight tabular-nums">{tr(s.n)}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              ))}
            </Reveal>
            <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-muted-foreground">
              {tr("Spain had fewer than half the visits, but 34.5% of them signed up, the highest conversion of any landing in the period.")}
            </p>
          </div>
        </section>

        {/* ------------------------------------------------ 04 EBOOK */}
        <section className="border-t border-border/60">
          <div className={section}>
            <Header title="An ebook on WhatsApp's new pricing">
              <p>
                {tr(
                  "In August 2026 Meta changed how it charges for WhatsApp Business messages. Xtendo wrote a guide about it, \"WhatsApp cambia las reglas\", and I got it as a Google Doc. I turned it into the ebook with the brand's look, made the pieces to promote it and built the landing where people download it by filling in a form.",
                )}
              </p>
              <p>{tr("The landing had 27 visits and 9 downloads, a 33.3% conversion rate. Few people saw it, but a third of them left their details.")}</p>
            </Header>

            <Reveal className="mt-12 grid gap-6 sm:grid-cols-2">
              <motion.div variants={fadeUp}>
                <ShotTile
                  shot={{ src: `${C}/ebook-cover.webp`, cap: "Key visual for the ebook" }}
                  ratio="aspect-square"
                  onOpen={() => open([`${C}/ebook-cover.webp`], tr("Key visual for the ebook"))}
                />
              </motion.div>
              <motion.div variants={fadeUp}>
                <ShotTile
                  shot={{ src: `${C}/ebook-post.webp`, cap: "LinkedIn post that promoted the download" }}
                  ratio="aspect-square"
                  onOpen={() => open([`${C}/ebook-post.webp`], tr("LinkedIn post that promoted the download"))}
                />
              </motion.div>
            </Reveal>

            <Reveal className="mt-6 grid gap-6 sm:grid-cols-3">
              {ebookPages.map((s, k) => (
                <motion.div key={s.src} variants={fadeUp}>
                  <ShotTile shot={s} ratio="aspect-[1800/1272]" onOpen={() => openGroup(ebookPages, "Ebook WhatsApp cambia las reglas", k)} />
                </motion.div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------ WHAT CHANGED */}
        <section className="relative overflow-hidden border-t border-border/60 bg-foreground text-background">
          <div className="relative mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
            <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
              <Reveal className="lg:col-span-6">
                <motion.h2 variants={fadeUp} className="text-3xl font-bold leading-[1.05] tracking-tight [text-wrap:balance] md:text-5xl">
                  {tr("What changed")}
                </motion.h2>
                <motion.p variants={fadeUp} className="mt-6 text-base leading-relaxed text-background/70 md:text-lg">
                  {tr(
                    "Between August 1 and December 10, 2026, Xtendo's HubSpot portal had 949 visits, 230 form submissions and 61 leads. The demand peaks webinar brought in the most leads, and the Spanish edition of Ventas Inteligentes converted best.",
                  )}
                </motion.p>
                <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-background/70 md:text-lg">
                  {tr("Every piece here is built on the brand system I set up for Xtendo.")}{" "}
                  <LocalLink
                    to="/projects/xtendo-global"
                    className="inline-flex items-center gap-1 font-semibold text-background underline decoration-accent-1/60 underline-offset-4 hover:decoration-accent-1"
                  >
                    {tr("See the brand system case")}
                    <ArrowRight className="h-4 w-4" />
                  </LocalLink>
                </motion.p>
              </Reveal>
              <Reveal className="grid grid-cols-2 gap-6 lg:col-span-6">
                {results.map((r) => (
                  <motion.div key={r.label} variants={fadeUp} className="border-t border-background/15 pt-5">
                    <p className="text-4xl font-bold tracking-tight tabular-nums text-accent-1 md:text-5xl">{tr(r.n)}</p>
                    <p className="mt-2 text-sm text-background/65">{tr(r.label)}</p>
                  </motion.div>
                ))}
                <motion.p variants={fadeUp} className="col-span-2 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-background/45">
                  {tr("HubSpot data, Aug 1 to Dec 10, 2026")}
                </motion.p>
              </Reveal>
            </div>
          </div>
        </section>

        <NextProject current="xtendo-webinars" />
      </main>
    </MotionConfig>
  );
}
