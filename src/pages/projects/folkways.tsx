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
  cover: { src: "/media/folkways/thumbnail.webp", w: 1600, h: 1200 },
  home: { src: "/media/folkways/home.webp", w: 1200, h: 7468 },
  product: { src: "/media/folkways/product-page.webp", w: 1200, h: 5521 },
  emailClub: { src: "/media/folkways/email-1.webp", w: 600, h: 1794 },
  emailCashback: { src: "/media/folkways/email-2.webp", w: 600, h: 3586 },
};

type Img = (typeof IMG)[keyof typeof IMG];
type OpenFn = (src: string, label: string) => void;

const YEAR = caseStudies.find((c) => c.slug === "folkways")?.year ?? "2025";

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

export function FolkwaysProject() {
  const { tr } = useTr();
  const caseLabel = useCaseLabel("folkways");
  const [lightbox, setLightbox] = useState<{ src: string; label: string } | null>(null);
  const open: OpenFn = (src, label) => setLightbox({ src, label });

  const meta = [
    { label: tr("Role"), value: tr("UI design and Shopify development") },
    { label: tr("Year"), value: YEAR },
    { label: tr("Scope"), value: tr("Store migration, native Liquid sections, product pages, HubSpot email flows") },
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
            <SectionLabel>{tr("Folkways · Shopify migration and e-commerce")}</SectionLabel>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight [text-wrap:balance] md:text-6xl">
              {tr("A wine store with 2,000+ products, moved to a simpler Shopify setup its team can run from one place.")}
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {tr(
                "Folkways already had a strong identity, but the store behind it ran on many apps and old processes spread across different tools. I kept the look and rebuilt the store on a newer Shopify theme with fewer apps, product pages that adapt to each wine and new email flows in HubSpot.",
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
              alt={tr("The Folkways store on a laptop")}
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
              "Folkways is a wine store with an established brand and more than 2,000 products. The site ran on a long list of apps, and the work behind it was split across different tools and outdated processes. Pages were slow, and every app was one more thing for the team to set up and keep running. They needed a more modern Shopify setup without changing how the brand looks.",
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
              title={tr("Same look, fewer apps")}
              body={tr(
                "I kept the Folkways identity as it was and moved the catalog to a newer Shopify theme. The cart, the upsell and the pop-ups used to come from separate apps. I coded them as native Liquid sections, with AI-assisted development, so the team edits them in the theme like any other section and the pages load less third-party code.",
              )}
            >
              <Figure caption={tr("Homepage. Category rows, staff picks and the wine club offer, all built with native sections.")}>
                <BrowserFrame img={IMG.home} label={tr("Folkways homepage")} onOpen={open} />
              </Figure>
            </Chapter>

            <Chapter
              index={2}
              title={tr("Product pages that change with each wine")}
              body={tr(
                "With 2,000+ bottles, one fixed template can't describe them all. I set up Shopify metafields so each product page shows its own details, such as grape, country, region and notes on where the wine comes from. I also added a subscription option next to the one-time purchase. The aim was to give shoppers enough information to trust the bottle and an easy way to keep buying.",
              )}
            >
              <Figure caption={tr("Product page. The details table and the region section change per product through metafields. The subscription sits next to the one-time purchase.")}>
                <BrowserFrame img={IMG.product} label={tr("Product page")} onOpen={open} />
              </Figure>
            </Chapter>

            <Chapter
              index={3}
              title={tr("Email flows in HubSpot")}
              body={tr(
                "I rebuilt the email flows in HubSpot, including cashback recovery and the wine club campaigns, and designed the templates to match the store. The cashback flow is there to bring one-time buyers back for a second order.",
              )}
            >
              <div className="mx-auto grid max-w-3xl gap-12 sm:grid-cols-2 sm:gap-10">
                <Figure caption={tr("Cashback reminder. It shows the customer's balance, three ways to spend it and one button.")}>
                  <PhoneFrame img={IMG.emailCashback} label={tr("Cashback reminder email")} onOpen={open} />
                </Figure>
                <Figure caption={tr("Wine club campaign with the 10% discount and the two plans side by side.")}>
                  <PhoneFrame img={IMG.emailClub} label={tr("Wine club campaign email")} onOpen={open} />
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
                "Folkways runs on fewer apps. The cart, upsell and pop-ups are managed in the Shopify theme, in the same place as the rest of the store, so the team has fewer tools to configure and keep running.",
              )}
            </p>
            <p>
              {tr(
                "Each of the 2,000+ product pages shows the details for that bottle, and shoppers can subscribe from the product page. The email flows now live in HubSpot, with templates that match the store.",
              )}
            </p>
          </div>
        </Reveal>
      </section>

      <NextProject current="folkways" />
    </main>
  );
}
