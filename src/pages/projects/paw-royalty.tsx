import { LocalLink } from "@/components/LocalLink";
import { LanguageToggle } from "@/components/LanguageToggle";
import { AnimatePresence, motion, useInView, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useTr } from "@/i18n/projectTranslate";
import { NextProject, useCaseLabel } from "@/components/case/NextProject";
import { caseStudies } from "@/lib/caseStudies";
import { ArrowLeft, Maximize2, X } from "lucide-react";

/* Images. Store pages are long full-page captures; frames show the top and open full size on click. */
const IMG = {
  cover: { src: "/media/paw-royalty/thumbnail.webp", w: 1600, h: 1200 },
  home: { src: "/media/paw-royalty/home.webp", w: 1200, h: 8028 },
  product: { src: "/media/paw-royalty/product-page.webp", w: 1200, h: 4888 },
  subscribe: { src: "/media/paw-royalty/subscribe-and-save.webp", w: 1200, h: 2911 },
  quiz: { src: "/media/paw-royalty/quiz.webp", w: 1200, h: 1203 },
  b2b: { src: "/media/paw-royalty/pr-b2b.webp", w: 883, h: 2000 },
  emailLaunch: { src: "/media/paw-royalty/email-1.webp", w: 600, h: 2518 },
  emailSubscribe: { src: "/media/paw-royalty/email-2.webp", w: 600, h: 2229 },
  emailCalming: { src: "/media/paw-royalty/email-3.webp", w: 599, h: 2987 },
};

type Img = (typeof IMG)[keyof typeof IMG];
type OpenFn = (src: string, label: string) => void;

const YEAR = caseStudies.find((c) => c.slug === "paw-royalty")?.year ?? "2025";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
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

function Lightbox({ src, label, onClose }: { src: string | null; label?: string; onClose: () => void }) {
  const { tr } = useTr();
  useEffect(() => {
    if (!src) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [src, onClose]);

  return (
    <AnimatePresence>
      {src ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/85 p-4 backdrop-blur-md md:p-10"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={label ?? tr("Image preview")}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-background/90 text-foreground shadow-[var(--shadow-card)] hover:bg-background md:right-6 md:top-6"
            aria-label={tr("Close preview")}
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative max-h-[90vh] w-[95vw] max-w-5xl overflow-y-auto overflow-x-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={src} alt={label ?? ""} className="block h-auto w-full" decoding="async" draggable={false} />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** A store page shown inside a simple browser window. Shows the top of the page; click opens the full page. */
function BrowserFrame({
  img,
  label,
  aspect = "aspect-[16/10]",
  onOpen,
}: {
  img: Img;
  label: string;
  aspect?: string;
  onOpen: OpenFn;
}) {
  const { tr } = useTr();
  return (
    <button
      type="button"
      onClick={() => onOpen(img.src, label)}
      aria-label={`${tr("See full page")}: ${label}`}
      className="group block w-full overflow-hidden rounded-2xl border border-border bg-card text-left shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1/60"
    >
      <div className="flex items-center gap-3 border-b border-border bg-secondary/60 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
        </span>
        <span className="truncate rounded-md bg-background px-3 py-1 font-mono text-[0.65rem] text-muted-foreground">
          {label}
        </span>
        <span className="ml-auto hidden items-center gap-1.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors group-hover:text-accent-1 sm:inline-flex">
          <Maximize2 className="h-3 w-3" />
          {tr("See full page")}
        </span>
      </div>
      <div className={`relative w-full overflow-hidden bg-white ${aspect}`}>
        <img
          src={img.src}
          alt={label}
          width={img.w}
          height={img.h}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      </div>
    </button>
  );
}

/** An email shown on a phone screen. */
function PhoneFrame({ img, label, onOpen }: { img: Img; label: string; onOpen: OpenFn }) {
  const { tr } = useTr();
  return (
    <button
      type="button"
      onClick={() => onOpen(img.src, label)}
      aria-label={`${tr("See full email")}: ${label}`}
      className="group mx-auto block w-full max-w-[300px] rounded-[2.4rem] border-[10px] border-foreground bg-foreground shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-1/60"
    >
      <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[1.7rem] bg-white">
        <span aria-hidden className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-foreground" />
        <img
          src={img.src}
          alt={label}
          width={img.w}
          height={img.h}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover object-top pt-9"
        />
      </div>
    </button>
  );
}

function Figure({ caption, children, className }: { caption: string; children: React.ReactNode; className?: string }) {
  return (
    <figure className={className}>
      {children}
      <figcaption className="mt-3 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

function Chapter({
  index,
  title,
  children,
  body,
}: {
  index: number;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-border/60 pt-12 md:pt-16">
      <Reveal className="grid gap-4 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <span className="font-mono text-xs font-semibold tracking-widest text-accent-1">
            {String(index).padStart(2, "0")}
          </span>
          <h3 className="mt-2 text-2xl font-bold leading-tight tracking-tight [text-wrap:balance] md:text-3xl">
            {title}
          </h3>
        </div>
        <p className="max-w-[60ch] text-base leading-relaxed text-foreground/80 md:col-span-7 md:text-lg">{body}</p>
      </Reveal>
      <Reveal className="mt-10">{children}</Reveal>
    </div>
  );
}

export function PawRoyaltyProject() {
  const { tr } = useTr();
  const caseLabel = useCaseLabel("paw-royalty");
  const [lightbox, setLightbox] = useState<{ src: string; label: string } | null>(null);
  const open: OpenFn = (src, label) => setLightbox({ src, label });

  const meta = [
    { label: tr("Role"), value: tr("Brand identity, UI design and Shopify development") },
    { label: tr("Year"), value: YEAR },
    { label: tr("Scope"), value: tr("Identity system, Shopify store, B2B portal, HubSpot emails") },
  ];

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      <Lightbox src={lightbox?.src ?? null} label={lightbox?.label} onClose={() => setLightbox(null)} />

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
            <SectionLabel>{tr("Paw Royalty · Brand identity and e-commerce")}</SectionLabel>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight [text-wrap:balance] md:text-6xl">
              {tr("A pet supplement brand that started as a logo file and launched in the US with its own store.")}
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {tr(
                "Paw Royalty came to me with a logo, a set of colors and a typeface. I turned them into a working identity system by building the place where the brand would sell: a Shopify store, a wholesale portal and the emails that go with them.",
              )}
            </p>
            <dl className="mt-10 grid max-w-4xl gap-6 border-t border-border/60 pt-6 sm:grid-cols-3">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                    {m.label}
                  </dt>
                  <dd className="mt-2 text-sm font-semibold leading-snug text-foreground md:text-base">{m.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal className="mt-14">
            <img
              src={IMG.cover.src}
              alt={tr("The Paw Royalty store on a tablet")}
              width={IMG.cover.w}
              height={IMG.cover.h}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] w-full rounded-[calc(var(--radius)+14px)] border border-border object-cover shadow-[var(--shadow-card)] md:aspect-[16/10]"
            />
          </Reveal>
        </div>
      </section>

      {/* The situation */}
      <section className="border-t border-border/60 bg-secondary/30">
        <Reveal className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-12 md:gap-12 md:px-10 md:py-24">
          <h2 className="text-3xl font-bold tracking-tight md:col-span-4 md:text-4xl">{tr("The situation")}</h2>
          <p className="max-w-[60ch] text-lg leading-relaxed text-foreground/85 md:col-span-8 md:text-xl">
            {tr(
              "Paw Royalty is a pet supplement brand preparing to launch in the US. The client had a logo, colors and a typeface, but no rules for using them and nowhere to sell. Everything a customer would see, from the product pages to the inbox, still had to be designed.",
            )}
          </p>
        </Reveal>
      </section>

      {/* What I did */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-24">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{tr("What I did")}</h2>
          </Reveal>
          <div className="mt-12 flex flex-col gap-20 md:gap-28">
            <Chapter
              index={1}
              title={tr("Building the identity inside the store")}
              body={tr(
                "I used the store as the place to work out the identity. Each page settled a question: heading sizes, button styles, how product photos sit on the light blue cards, where the certification badges go. I designed the UI and coded the theme in Shopify Liquid with AI-assisted development, so those decisions are built into the store itself.",
              )}
            >
              <Figure caption={tr("Homepage. The logo, palette and type in use for the first time, from the hero to the best sellers.")}>
                <BrowserFrame img={IMG.home} label={tr("Paw Royalty homepage")} onOpen={open} />
              </Figure>
            </Chapter>

            <Chapter
              index={2}
              title={tr("Pages that explain the product")}
              body={tr(
                "People buying supplements for a pet want to know what is inside. Product pages list ingredients, certifications and FAQs, and offer Subscribe & Save with 15% off next to the regular price. A dedicated subscription page and a wellness quiz help people who don't know which formula they need yet.",
              )}
            >
              <div className="flex flex-col gap-10">
                <Figure caption={tr("Product page with ingredients, certifications and the Subscribe & Save option.")}>
                  <BrowserFrame img={IMG.product} label={tr("Product page")} onOpen={open} />
                </Figure>
                <div className="grid gap-10 md:grid-cols-2">
                  <Figure caption={tr("Subscribe & Save page. Pick a formula and how often it ships, and save 15% on every order.")}>
                    <BrowserFrame
                      img={IMG.subscribe}
                     
                      label={tr("Subscribe & Save page")}
                      aspect="aspect-[4/3]"
                      onOpen={open}
                    />
                  </Figure>
                  <Figure caption={tr("Wellness quiz. It asks about breed, age and health goals and recommends a formula. The answers go to the email list for segmenting.")}>
                    <BrowserFrame
                      img={IMG.quiz}
                     
                      label={tr("Wellness quiz")}
                      aspect="aspect-[4/3]"
                      onOpen={open}
                    />
                  </Figure>
                </div>
              </div>
            </Chapter>

            <Chapter
              index={3}
              title={tr("A wholesale portal in the same store")}
              body={tr(
                "Paw Royalty also sells to retail partners. Instead of a second store, I built a B2B section inside the same Shopify site. Partner accounts carry a b2b tag, and only those accounts see wholesale prices, the volume price table and the quick order list.",
              )}
            >
              <Figure caption={tr("The wholesale portal as a logged-in retail partner sees it: terms, how ordering works and volume pricing.")}>
                <BrowserFrame img={IMG.b2b} label={tr("Wholesale portal")} onOpen={open} />
              </Figure>
            </Chapter>

            <Chapter
              index={4}
              title={tr("Emails in HubSpot")}
              body={tr(
                "I designed and built the emails in HubSpot with the same type, colors and product photos as the store, so the brand looks the same in the inbox as on the site.",
              )}
            >
              <div className="grid gap-12 sm:grid-cols-3 sm:gap-8">
                <Figure caption={tr("Launch campaign with the best sellers and a first-order code.")}>
                  <PhoneFrame img={IMG.emailLaunch} label={tr("Launch campaign email")} onOpen={open} />
                </Figure>
                <Figure caption={tr("Subscribe & Save email with one button per formula.")}>
                  <PhoneFrame img={IMG.emailSubscribe} label={tr("Subscribe & Save email")} onOpen={open} />
                </Figure>
                <Figure caption={tr("Welcome email for the Calming formula, with ingredients and reviews.")}>
                  <PhoneFrame img={IMG.emailCalming} label={tr("Calming welcome email")} onOpen={open} />
                </Figure>
              </div>
            </Chapter>
          </div>
        </div>
      </section>

      {/* What changed */}
      <section className="border-t border-border/60 bg-secondary/30">
        <Reveal className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-12 md:gap-12 md:px-10 md:py-24">
          <h2 className="text-3xl font-bold tracking-tight md:col-span-4 md:text-4xl">{tr("What changed")}</h2>
          <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed text-foreground/85 md:col-span-8 md:text-xl">
            <p>
              {tr(
                "Paw Royalty launched in the US with a brand identity that is used the same way on every page and in every email. The logo, colors and type that arrived as loose files now have a defined use across the store.",
              )}
            </p>
            <p>
              {tr(
                "The team sells to pet owners and to retail partners from one Shopify store. Subscriptions, the quiz and wholesale orders all run inside it, and the HubSpot emails match its look.",
              )}
            </p>
          </div>
        </Reveal>
      </section>

      <NextProject current="paw-royalty" />
    </main>
  );
}
