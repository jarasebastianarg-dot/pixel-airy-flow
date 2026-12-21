import { useState, useEffect, useRef } from "react";
import { LocalLink } from "@/components/LocalLink";
import { useLanguage } from "@/i18n/LanguageContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import cvAsset from "@/assets/JaraSebastian_CV.pdf.asset.json";
import { caseStudies } from "@/lib/caseStudies";
import { services } from "@/lib/services";
import { landings } from "@/lib/landings";
import { dictionary, type Lang } from "@/i18n/dictionary";
import { localizePath } from "@/i18n/locale";
import { jsonLd, pageMeta, personSchema, serviceSchema, websiteSchema, absoluteUrl } from "@/lib/seo";
import { motion, useMotionValue, useSpring, useInView, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  ShoppingBag,
  Mail,
  Palette,
  Bot,
  Linkedin,
  ArrowRight,
  Download,
  GraduationCap,
  Briefcase,
  Copy,
  Check,
  MousePointerClick,
} from "lucide-react";

// Resized WebP of the portrait (the original JPG stays for the Person schema image)
const portrait = { url: "/media/portrait-800.webp" };

const homeCopy = {
  en: {
    title: "Sebastián Jara | Freelance Brand Designer & Strategist · Branding, Shopify, HubSpot",
    description:
      "Freelance brand designer and strategist from Buenos Aires. Brand identity, brand manuals, HubSpot landing pages and emails, and Shopify store design, built with AI. Remote, in English and Spanish.",
    social: "Sebastián Jara | Brand & Design Strategy",
    imageAlt: "Sebastián Jara, brand and design strategist",
  },
  es: {
    title: "Sebastián Jara | Diseñador de marca freelance · Branding, Shopify y HubSpot",
    description:
      "Diseñador de marca y estratega freelance en Buenos Aires: identidad visual, manual de marca, landing pages y emails en HubSpot y diseño de tiendas Shopify, con IA. Remoto, en español e inglés.",
    social: "Sebastián Jara | Estrategia de marca y diseño",
    imageAlt: "Sebastián Jara, estratega de marca y diseño",
  },
};

/** <head> for the home page in one language (used by / and /es) */
export function homeHead(lang: Lang) {
  const c = homeCopy[lang];
  const base = pageMeta({
    title: c.title,
    description: c.description,
    path: "/",
    lang,
    type: "profile",
    socialTitle: c.social,
    imageAlt: c.imageAlt,
  });
  const faq = dictionary[lang].faq.items;
  const url = absoluteUrl(localizePath("/", lang));
  return {
    ...base,
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@graph": [
          personSchema,
          serviceSchema,
          websiteSchema,
          {
            "@type": "ProfilePage",
            "@id": `${url}#profile`,
            url,
            name: c.title,
            inLanguage: lang,
            mainEntity: { "@id": personSchema["@id"] },
            isPartOf: { "@id": websiteSchema["@id"] },
          },
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            inLanguage: lang,
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ],
      }),
    ],
  };
}

/* ─────────────────────────── data ─────────────────────────── */

const serviceIcons = [Palette, MousePointerClick, ShoppingBag, Bot] as const;
/* Same order as t.services.items: each card links to its service page */
const serviceSlugs = ["brand-identity", "landing-pages-email", "shopify-stores", "ai-design-workflows"] as const;

/**
 * Latest CVs (EN/ES), served from /public/cv/ by site language.
 * Flip HAS_NEW_CV to true once /public/cv/ has both PDFs; until then the old file stays.
 */
const HAS_NEW_CV = true;
const CV = {
  en: { href: "/cv/SebastianJara_CV_EN.pdf", file: "SebastianJara_CV_EN.pdf" },
  es: { href: "/cv/SebastianJara_CV_ES.pdf", file: "SebastianJara_CV_ES.pdf" },
};
function useCv() {
  const { lang } = useLanguage();
  if (!HAS_NEW_CV) return { href: cvAsset.url, file: "JaraSebastian_CV.pdf" };
  return CV[lang];
}

const EMAIL = "jarasebastian.arg@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/sebastian-jara-dsgn/";


/* ─────────────────────── motion helpers ─────────────────────── */

function animateScrollTo(targetY: number, duration = 1100) {
  const startY = window.scrollY;
  const delta = targetY - startY;
  if (Math.abs(delta) < 2) return;
  const startTime = performance.now();
  // easeInOutQuart — slow start, fast middle, gentle landing
  const ease = (t: number) =>
    t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

  let cancelled = false;
  const cancel = () => {
    cancelled = true;
  };
  window.addEventListener("wheel", cancel, { passive: true, once: true });
  window.addEventListener("touchstart", cancel, { passive: true, once: true });

  function step(now: number) {
    if (cancelled) return;
    const elapsed = Math.min((now - startTime) / duration, 1);
    window.scrollTo(0, startY + delta * ease(elapsed));
    if (elapsed < 1) requestAnimationFrame(step);
    else {
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
    }
  }
  requestAnimationFrame(step);
}

function smoothScrollTo(id: string) {
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window === "undefined") return;
    const target =
      id === "top" ? document.body : document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const y =
      id === "top"
        ? 0
        : target.getBoundingClientRect().top + window.scrollY - 72;
    const distance = Math.abs(y - window.scrollY);
    // duration scales with distance for a natural feel (clamped 700–1400ms)
    const duration = Math.min(1400, Math.max(700, distance * 0.6));
    animateScrollTo(y, duration);
    if (history.replaceState) {
      history.replaceState(null, "", id === "top" ? " " : `#${id}`);
    }
  };
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

function Reveal({
  children,
  className,
  stagger = 0.08,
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
      variants={{ show: { transition: { staggerChildren: stagger } } }}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function MagneticButton({
  children,
  href,
  className,
  download,
  target,
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
  download?: string | boolean;
  target?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  }
  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

/* ─────────────────────────── page ─────────────────────────── */

export function HomePage() {
  const { lang, t } = useLanguage();
  const cv = useCv();
  const projectMailto = `mailto:${EMAIL}?subject=${encodeURIComponent(t.contact.mailSubject)}`;
  const [featured, ...rest] = caseStudies;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-background text-foreground">

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-4">
          <a
            href="#top"
            onClick={smoothScrollTo("top")}
            aria-label="Sebastián Jara, home"
            className="mr-auto flex min-h-[44px] min-w-[44px] items-center gap-3 font-display text-lg font-bold tracking-tight"
          >
            <SJMonogram />
            <span className="hidden text-sm font-semibold sm:inline">Sebastián Jara</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {[
              { href: "#works", label: t.nav.work },
              { href: "#services", label: t.nav.services },
              { href: "#about", label: t.nav.about },
              { href: "#contact", label: t.nav.contact },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={smoothScrollTo(l.href.slice(1))}
                className="inline-flex min-h-[44px] items-center rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <a
              href="#contact"
              data-cta="header"
              onClick={smoothScrollTo("contact")}
              className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-accent px-3.5 py-2.5 text-xs font-semibold text-accent-foreground shadow-[var(--shadow-accent)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 sm:px-4 sm:py-2"
            >
              {t.nav.cta}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </header>

      <motion.main
        key={lang}
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="mx-auto max-w-6xl px-6"
      >
        {/* Hero */}
        <div id="top" className="py-20 md:py-28">
          <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-muted-foreground">
            {t.hero.badge}
          </span>
          <h1 className="mt-6 max-w-5xl break-words pb-1 text-4xl font-bold leading-[1.06] tracking-tight [text-wrap:balance] sm:text-5xl md:text-6xl lg:text-7xl">
            {t.hero.headline.pre}
            <span className="font-serif font-normal italic text-accent-1">{t.hero.headline.em1}</span>
            {t.hero.headline.mid}
            {t.hero.headline.em2}
            {t.hero.headline.post}
          </h1>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted-foreground md:text-xl">{t.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton
              href="#works"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-accent)] transition-transform duration-200 active:scale-95 sm:px-7"
            >
              {t.hero.ctaPrimary}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton
              href={projectMailto}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold transition-colors duration-200 hover:bg-secondary active:scale-95 sm:px-7"
            >
              <Mail className="h-4 w-4" />
              {t.hero.ctaSecondary}
            </MagneticButton>
          </div>
        </div>

        {/* Selected work: one card anatomy for every project */}
        <section id="works" className="scroll-mt-24">
          <h2 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl">{t.sections.works}</h2>
          <Reveal className="grid grid-cols-1 gap-6 md:grid-cols-2" stagger={0.1}>
            <ProjectCard slug={featured.slug} wide />
            {rest.map((c) => (
              <ProjectCard key={c.slug} slug={c.slug} />
            ))}
          </Reveal>
        </section>

        {/* What I do: an open list, so it does not repeat the project-card layout */}
        <section id="services" className="scroll-mt-24 pt-28">
          <Reveal className="max-w-3xl" stagger={0.1}>
            <motion.h2 variants={fadeUp} className="text-4xl font-bold leading-[1.05] tracking-tight [text-wrap:balance] md:text-5xl">
              {t.services.heading.pre}
              {t.services.heading.em}
              {t.services.heading.post}
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              {t.services.intro}
            </motion.p>
          </Reveal>

          <Reveal className="mt-14 grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2" stagger={0.08}>
            {t.services.items.map((s, i) => {
              const Icon = serviceIcons[i];
              return (
                <motion.article key={s.title} variants={fadeUp} className="group border-t border-border pt-8">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary text-accent-1 transition-colors duration-300 group-hover:bg-gradient-accent group-hover:text-accent-foreground">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold leading-tight tracking-tight">{s.title}</h3>
                  <p className="mt-3 max-w-[48ch] text-[0.95rem] leading-relaxed text-muted-foreground">{s.desc}</p>
                  <p className="mt-5 text-sm text-foreground/70">{s.tools.join(", ")}</p>
                  <LocalLink
                    to={`/services/${serviceSlugs[i]}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-1 hover:underline"
                  >
                    {t.services.more}
                    <ArrowRight className="h-4 w-4" />
                  </LocalLink>
                </motion.article>
              );
            })}
          </Reveal>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 pt-28">
          <Reveal className="bento-card overflow-hidden p-8 md:p-14" stagger={0.12}>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-center">
              <motion.div variants={fadeUp} className="md:col-span-1">
                <img
                  src={portrait.url}
                  alt={t.about.portraitAlt}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={800}
                  className="aspect-square w-full rounded-2xl bg-secondary object-cover"
                />
              </motion.div>
              <motion.div variants={fadeUp} className="min-w-0 md:col-span-2">
                <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                  {t.about.heading.pre}
                  <span className="text-muted-foreground">{t.about.heading.em}</span>
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{t.about.bio}</p>
              </motion.div>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
              <motion.div variants={fadeUp} className="min-w-0 md:col-span-2">
                <div className="mb-8 flex items-center gap-2">
                  <Briefcase className="h-4 w-4 shrink-0 text-accent-1" />
                  <h3 className="text-lg font-bold tracking-tight">{t.sections.experience}</h3>
                </div>
                <ol className="relative border-l border-border pl-8">
                  {t.experience.map((item) => (
                    <li key={item.role + item.period} className="relative mb-10 last:mb-0">
                      <span className="absolute -left-[2.6rem] top-1 grid h-4 w-4 place-items-center rounded-full border-2 border-background bg-gradient-accent" />
                      <span className="text-xs font-semibold uppercase tracking-widest text-accent-1">{item.period}</span>
                      <h4 className="mt-1 text-lg font-bold tracking-tight">{item.role}</h4>
                      <p className="mt-0.5 text-sm font-medium text-foreground/80">{item.company}</p>
                      <ul className="mt-3 flex flex-col gap-2">
                        {item.highlights.map((h) => (
                          <li
                            key={h}
                            className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-[0.55rem] before:h-1 before:w-1 before:rounded-full before:bg-accent-1"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </motion.div>

              <motion.div variants={fadeUp} className="min-w-0 md:col-span-1">
                <div className="mb-8 flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 shrink-0 text-accent-1" />
                  <h3 className="text-lg font-bold tracking-tight">{t.sections.credentials}</h3>
                </div>
                <ul className="flex flex-col gap-6">
                  {t.credentials.map((c) => (
                    <li key={c.title + c.period} className="leading-snug">
                      <p className="text-sm font-bold tracking-tight">{c.title}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{c.institution}</p>
                      <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-widest text-accent-1">{c.period}</p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </Reveal>
        </section>

        {/* FAQ: short, direct answers people and AI assistants can quote */}
        <section id="faq" className="scroll-mt-24 pt-28">
          <Reveal className="max-w-3xl" stagger={0.1}>
            <motion.h2 variants={fadeUp} className="text-4xl font-bold leading-[1.05] tracking-tight [text-wrap:balance] md:text-5xl">
              {t.faq.heading}
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              {t.faq.intro}
            </motion.p>
          </Reveal>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {t.faq.items.map((f) => (
              <div key={f.q} className="py-6">
                <h3 className="text-lg font-semibold tracking-tight md:text-xl">{f.q}</h3>
                <p className="mt-2 max-w-[70ch] text-base leading-relaxed text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 py-28">
          <Reveal className="relative overflow-hidden rounded-[calc(var(--radius)+18px)] bg-foreground p-8 text-background md:p-14" stagger={0.1}>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,oklch(0.72_0.18_45_/_0.3),transparent_55%),radial-gradient(circle_at_10%_100%,oklch(0.7_0.19_25_/_0.22),transparent_60%)]"
            />
            <div className="relative grid gap-10 md:grid-cols-12 md:items-end">
              <motion.div variants={fadeUp} className="md:col-span-7">
                <h2 className="text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                  {t.contact.heading.pre}
                  {t.contact.heading.em}
                  {t.contact.heading.post}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-background/70 md:text-lg">{t.contact.body}</p>
                <a href={`mailto:${EMAIL}`} className="mt-6 inline-block break-all text-lg font-semibold underline decoration-accent-1/60 underline-offset-4 hover:decoration-accent-1 md:text-xl">
                  {EMAIL}
                </a>
              </motion.div>
              <motion.div variants={fadeUp} className="flex flex-col gap-3 md:col-span-5">
                <MagneticButton
                  href={projectMailto}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-accent px-8 py-4 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-accent)] transition-transform duration-200 active:scale-95"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {t.contact.cta}
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </MagneticButton>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <SocialLink icon={Linkedin} label="LinkedIn" href={LINKEDIN} target="_blank" />
                  <SocialLink icon={Mail} label={t.contact.email} href={`mailto:${EMAIL}`} />
                  <CopyEmailButton email={EMAIL} />
                </div>
                {/* Separate, quieter path for recruiters: the CV stays one click away */}
                <p className="pt-2 text-sm text-background/70">
                  {t.contact.recruiters}{" "}
                  <a
                    href={cv.href}
                    download={cv.file}
                    className="inline-flex items-center gap-1 font-semibold text-background underline decoration-accent-1/60 underline-offset-4 hover:decoration-accent-1"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" />
                    {t.contact.downloadCv}
                    {HAS_NEW_CV ? <span className="font-normal opacity-80"> ({t.contact.cvNote})</span> : null}
                  </a>
                </p>
              </motion.div>
            </div>
          </Reveal>
          {/* Footer links: every service and topic page is one click from the home (helps Google find and index them) */}
          <nav aria-label={lang === "es" ? "Servicios y temas" : "Services and topics"} className="grid gap-8 pt-14 text-sm sm:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{t.sections.services}</p>
              <ul className="space-y-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <LocalLink to={`/services/${s.slug}`} className="text-foreground/80 underline-offset-4 hover:text-foreground hover:underline">
                      {s[lang].name}
                    </LocalLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{lang === "es" ? "Temas" : "Topics"}</p>
              <ul className="space-y-2">
                {landings.map((l) => (
                  <li key={l.id}>
                    <a href={l[lang].path} className="text-foreground/80 underline-offset-4 hover:text-foreground hover:underline">
                      {l[lang].keyword.charAt(0).toUpperCase() + l[lang].keyword.slice(1)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <p className="pt-10 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} {t.contact.footer}
          </p>
        </section>
      </motion.main>
    </div>
  );
}

/* ─────────────────────── components ─────────────────────── */

function SJMonogram({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-gradient-accent text-accent-foreground shadow-[var(--shadow-accent)] ${className}`}
    >
      <svg viewBox="0 0 40 40" className="h-9 w-9" role="img">
        <defs>
          <linearGradient id="sj-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.99 0.01 60)" />
            <stop offset="100%" stopColor="oklch(0.95 0.03 60)" />
          </linearGradient>
        </defs>
        <text
          x="50%"
          y="54%"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="var(--font-serif)"
          fontStyle="italic"
          fontWeight="500"
          fontSize="22"
          fill="url(#sj-stroke)"
          letterSpacing="-1"
        >
          SJ
        </text>
      </svg>
    </span>
  );
}


/** The one card used for every project: same image ratio, same text blocks, same hover. */
function ProjectCard({ slug, wide = false }: { slug: (typeof caseStudies)[number]["slug"]; wide?: boolean }) {
  const { t } = useLanguage();
  const c = caseStudies.find((x) => x.slug === slug)!;
  const copy = t.works.items[slug];
  return (
    <motion.div variants={fadeUp} className={`h-full ${wide ? "md:col-span-2" : ""}`}>
      <LocalLink
        to={c.href}
       
        className={`group grid h-full overflow-hidden rounded-[calc(var(--radius)+16px)] border border-border bg-card shadow-[var(--shadow-card)] transition-shadow duration-500 hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1 ${
          wide ? "md:grid-cols-12" : ""
        }`}
      >
        <div className={`relative aspect-[16/10] overflow-hidden bg-secondary ${wide ? "md:col-span-7 md:aspect-auto md:min-h-[24rem]" : ""}`}>
          <img
            src={c.cover}
            alt={`${c.client}: ${copy.headline}`}
            width={1600}
            height={1000}
            loading={wide ? "eager" : "lazy"}
            fetchPriority={wide ? "high" : "auto"}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
        </div>
        <div className={`flex flex-col gap-4 p-6 md:p-8 ${wide ? "md:col-span-5 md:justify-center md:p-10" : ""}`}>
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-foreground">
              {c.client} <span className="font-normal text-muted-foreground">· {c.year}</span>
            </p>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-1" />
          </div>
          <h3 className={`font-bold leading-tight tracking-tight ${wide ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"}`}>{copy.headline}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">{copy.body}</p>
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
            <span className="rounded-full bg-gradient-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{copy.tag}</span>
            {copy.disciplines.map((d) => (
              <span key={d} className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                {d}
              </span>
            ))}
          </div>
        </div>
      </LocalLink>
    </motion.div>
  );
}


function SocialLink({
  icon: Icon,
  label,
  href = "#",
  target,
}: {
  icon: typeof Linkedin;
  label: string;
  href?: string;
  target?: string;
}) {
  const isExternal = target === "_blank";
  return (
    <a
      href={href}
      target={target}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full border border-border bg-card px-4 py-3.5 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-secondary active:scale-95"
    >
      <Icon className="h-4 w-4 shrink-0" />
      {label}
    </a>
  );
}

function CopyEmailButton({ email }: { email: string }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      // Fallback for restricted contexts: use a hidden textarea + execCommand
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } finally {
        document.body.removeChild(ta);
      }
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <button
      data-track="copy_email"
      type="button"
      onClick={handleCopy}
      aria-label={t.contact.copyAria}
      className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full border border-border bg-card px-4 py-3.5 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-secondary active:scale-95"
    >
      {copied ? (
        <Check className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
      ) : (
        <Copy className="h-4 w-4 shrink-0" aria-hidden />
      )}
      {copied ? t.contact.copied : t.contact.copy}
    </button>
  );
}
