import { useRef, useState } from "react";
import { focusRing } from "@/components/site/styles";
import { swapImage } from "@/motion/swap";

type Props = {
  name: string;
  /** "Slide", before its number */
  slide: string;
  previous: string;
  next: string;
  slides: { src: string; caption: string }[];
};

/** A presentation to go through with the arrows, the thumbnails or a swipe */
export function Deck({ name, slide, previous, next, slides }: Props) {
  const [current, setCurrent] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const page = useRef<HTMLImageElement>(null);
  const show = (next: number, back: boolean) => {
    if (next === current) return;
    swapImage(page.current, back);
    setCurrent(next);
  };
  const turn = (by: number) => show((current + by + slides.length) % slides.length, by < 0);

  return (
    <div className="deck">
      <div className="flex justify-between gap-4 text-sm text-[#ECEBE6]/70">
        <p>{name}</p>
        <p className="whitespace-nowrap">
          {slide} {current + 1} / {slides.length}
        </p>
      </div>
      <div
        className="deck-stage"
        onTouchStart={(e) => {
          touch.current =
            e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const x = e.changedTouches[0].clientX - touch.current.x;
          const y = e.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.5) turn(x < 0 ? 1 : -1);
        }}
      >
        <button
          type="button"
          aria-label={previous}
          onClick={() => turn(-1)}
          className={`deck-turn ${focusRing}`}
        >
          ←
        </button>
        <div className="deck-page">
          <img
            ref={page}
            src={slides[current].src}
            alt={slides[current].caption}
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="aspect-video w-full object-cover"
          />
        </div>
        <button
          type="button"
          aria-label={next}
          onClick={() => turn(1)}
          className={`deck-turn ${focusRing}`}
        >
          →
        </button>
      </div>
      <p aria-live="polite" className="text-center text-[15px] text-[#ECEBE6]/75">
        {slides[current].caption}
      </p>
      <div className="deck-thumbs">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            aria-label={`${slide} ${i + 1}`}
            aria-current={i === current}
            onClick={() => show(i, i < current)}
            className={focusRing}
          >
            <img src={s.src} alt="" width={1600} height={900} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
    </div>
  );
}
