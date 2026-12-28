import { useRef, type CSSProperties } from "react";
import { X } from "lucide-react";
import { Arrow } from "@/components/site/Arrow";
import { focusRing } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";
import { useWindowScroll } from "./useWindowScroll";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Name shown on the bar of the window */
  label: string;
  /** Shape of the window on a computer, such as "16/10". On a phone it is taller. */
  ratio?: string;
  /** With a version for phones, the window shows all of the picture and does not scroll */
  phone?: { src: string; width: number; height: number };
  className?: string;
};

/**
 * A long page seen through a window. It scrolls in its place, and a sign says so until the visitor
 * tries it. It never moves on its own. The whole picture also opens over the page.
 */
export function Screenshot({
  src,
  alt,
  width,
  height,
  label,
  ratio,
  phone,
  className = "",
}: Props) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const { view, long, atStart, pointed, seeMore } = useWindowScroll();
  const open = () => dialog.current?.showModal();

  return (
    <>
      <div className="@container overflow-hidden rounded-[20px] border border-border bg-card">
        <div className="flex items-center gap-1.5 border-b border-border px-3.5 py-2.5 text-[13px] text-muted-foreground">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              aria-hidden
              className="h-[9px] w-[9px] shrink-0 rounded-full bg-input"
            />
          ))}
          <span className="ml-2 min-w-0 flex-1 truncate">{label}</span>
          <a
            href={src}
            target="_blank"
            rel="noopener"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              open();
            }}
            className={`tap whitespace-nowrap text-foreground ${focusRing}`}
          >
            {t.case.fullPage}
            <Arrow>↗</Arrow>
          </a>
        </div>
        <div
          style={{ "--ratio": ratio, "--tall": height / width } as CSSProperties}
          className={`shot-frame ${phone ? "shot-whole" : ratio ? "shot-ratio" : ""} ${className}`}
        >
          <div
            ref={view}
            tabIndex={long ? 0 : undefined}
            role={long ? "region" : undefined}
            aria-label={long ? label : undefined}
            onClick={open}
            className={`shot-window ${focusRing}`}
          >
            <picture>
              {phone ? (
                <source
                  media="(width < 48rem)"
                  srcSet={phone.src}
                  width={phone.width}
                  height={phone.height}
                />
              ) : null}
              <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </picture>
          </div>
          {long && !pointed ? <div aria-hidden onClick={open} className="shot-pass" /> : null}
          {long ? (
            <div aria-hidden data-hidden={!atStart || undefined} className="shot-more">
              <button type="button" tabIndex={-1} onClick={seeMore}>
                <ScrollSign />
                <span className="shot-mouse">
                  {t.case.scroll} <span>{t.case.scrollFor}</span>
                </span>
                <span className="shot-touch">
                  {t.case.swipe} {t.case.scrollFor}
                </span>
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <dialog ref={dialog} aria-label={alt} className="shot-dialog">
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="sticky top-3 m-3 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-[#F2F0EB] px-[22px] text-base font-semibold text-ink"
        >
          <X aria-hidden className="h-4 w-4" />
          {t.case.closeFullPage}
        </button>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className="mx-auto h-auto w-full max-w-[1200px]"
        />
      </dialog>
    </>
  );
}

/** A mouse with its wheel, or a finger's path on a phone */
function ScrollSign() {
  return (
    <svg viewBox="0 0 20 28" className="h-7 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="1" y="1" width="18" height="26" rx="9" />
      <line x1="10" x2="10" y1="7" y2="11" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
