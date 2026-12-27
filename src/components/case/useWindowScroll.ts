import { useEffect, useRef, useState } from "react";

/** How long the wheel has to rest at the end of the window before it moves the page again */
const REST = 300;
/** Right after the page moves, a move of the mouse does not count as pointing at the window */
const PAGE_REST = 200;

/**
 * Scrolls a long picture inside its window and leaves the page still:
 * - The mouse wheel moves the picture once the visitor points at it. If the window only passes
 *   below the cursor while they go down the page, the page keeps moving.
 * - At the end of the picture the page waits for the wheel to rest before it moves again.
 * Touch and the keyboard use the scroll of the browser.
 */
export function useWindowScroll() {
  const view = useRef<HTMLDivElement>(null);
  /** There is more to see than what fits in the window */
  const [long, setLong] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [pointed, setPointed] = useState(false);

  useEffect(() => {
    const element = view.current!;
    let rest = 0;
    let pageMovedAt = 0;
    let last: { x: number; y: number } | undefined;

    const atEdge = () =>
      element.scrollTop <= 0 ||
      element.scrollTop + element.clientHeight >= element.scrollHeight - 1;
    const hold = () => {
      clearTimeout(rest);
      if (atEdge()) rest = window.setTimeout(release, REST);
      else element.style.overscrollBehaviorY = "contain";
    };
    const release = () => {
      if (atEdge()) element.style.overscrollBehaviorY = "";
    };
    const onScroll = () => {
      setAtStart(element.scrollTop < 24);
      hold();
    };
    const onPageScroll = () => {
      pageMovedAt = performance.now();
    };
    // The browser also sends this event when the page moves below a mouse that is still
    const onMove = (e: PointerEvent) => {
      const moved = last && Math.hypot(e.clientX - last.x, e.clientY - last.y) > 2;
      last = { x: e.clientX, y: e.clientY };
      if (moved && performance.now() - pageMovedAt > PAGE_REST) setPointed(true);
    };
    const onLeave = () => {
      last = undefined;
      setPointed(false);
    };
    const frame = element.parentElement!;
    const size = new ResizeObserver(() =>
      setLong(element.scrollHeight - element.clientHeight > 24),
    );

    // The sign moves a few times, when the window comes into view (.shot-more in pages.css)
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) frame.dataset.seen = "";
      },
      { threshold: 0.6 },
    );

    size.observe(element);
    seen.observe(element);
    element.addEventListener("scroll", onScroll, { passive: true });
    element.addEventListener("wheel", hold, { passive: true });
    window.addEventListener("scroll", onPageScroll, { passive: true });
    frame.addEventListener("pointermove", onMove);
    frame.addEventListener("pointerleave", onLeave);
    return () => {
      clearTimeout(rest);
      size.disconnect();
      seen.disconnect();
      element.removeEventListener("scroll", onScroll);
      element.removeEventListener("wheel", hold);
      window.removeEventListener("scroll", onPageScroll);
      frame.removeEventListener("pointermove", onMove);
      frame.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const seeMore = () =>
    view.current?.scrollBy({ top: view.current.clientHeight * 0.7, behavior: "smooth" });

  return { view, long, atStart, pointed, seeMore };
}
