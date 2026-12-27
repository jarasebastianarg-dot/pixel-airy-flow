import { useRef, type CSSProperties } from "react";
import { X } from "lucide-react";
import { Arrow } from "@/components/site/Arrow";
import { focusRing } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Name shown on the bar of the window */
  label: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * A long page seen through a window. The whole one opens over the page, so the mouse wheel
 * never gets caught inside a screenshot. src/motion/scenes.ts moves it a little as the reader scrolls.
 */
export function Screenshot({ src, alt, width, height, label, className = "", style }: Props) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const image = (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className="h-auto w-full"
    />
  );

  return (
    <>
      <div className="overflow-hidden rounded-[20px] border border-border bg-card">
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
              dialog.current?.showModal();
            }}
            className={`tap whitespace-nowrap text-foreground ${focusRing}`}
          >
            {t.case.fullPage}
            <Arrow>↗</Arrow>
          </a>
        </div>
        {/* The link above does the same for the keyboard */}
        <div
          onClick={() => dialog.current?.showModal()}
          style={style}
          className={`shot-window cursor-zoom-in overflow-hidden bg-white ${className}`}
        >
          {image}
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
