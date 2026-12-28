/*
 * Changes of the whole page, with the browser's own View Transitions:
 *   cut    another page opens behind the slanted bar
 *   cover  the photo of a project grows into the cover of its case
 *   theme  light and dark, also behind the bar
 *   lang   the page stays put and only the words change
 * Browsers without View Transitions, and visitors who ask for less motion, get the change at once.
 * The styles are in src/styles/motion.css, under [data-change].
 */
import { LEAN, MENU_HEIGHT, prefersCalm, rect, visible } from "./geometry";

export type Change = "cover" | "cut" | "theme" | "lang";

let busy = false;

const canChange = () => typeof document.startViewTransition === "function" && !prefersCalm();
const caseCover = () => document.querySelector<HTMLElement>(".brand-theme main header");

/** Runs an update of the page under a transition. `photo` is the picture that grows in a "cover". */
export async function change(
  kind: Change,
  update: () => void | Promise<void>,
  photo?: HTMLElement | null,
): Promise<void> {
  if (!canChange() || busy) return update();
  busy = true;
  const root = document.documentElement;
  root.dataset.change = kind;
  const page = document.querySelector(".brand-theme");
  // Shows behind both pages while they change
  if (page) root.style.setProperty("--change-background", getComputedStyle(page).backgroundColor);
  photo?.style.setProperty("view-transition-name", "cover");

  let bar: HTMLElement | undefined;
  let unnamePieces = kind === "lang" ? namePieces() : undefined;

  const transition = document.startViewTransition(async () => {
    await update();
    photo?.style.removeProperty("view-transition-name");
    if (kind === "lang") {
      unnamePieces?.();
      unnamePieces = namePieces();
    }
    if (kind === "cover") caseCover()?.style.setProperty("view-transition-name", "cover");
    if (kind === "cut" || kind === "theme") {
      bar = document.createElement("div");
      bar.className = "change-bar";
      document.body.append(bar);
    }
  });

  transition.ready
    .then(() => {
      if (kind === "cover") openCover();
      if (bar) crossScreen(kind === "theme");
    })
    .catch(() => {});

  const end = () => {
    busy = false;
    bar?.remove();
    unnamePieces?.();
    caseCover()?.style.removeProperty("view-transition-name");
    delete root.dataset.change;
  };
  transition.finished.then(end, end);
  return transition.updateCallbackDone;
}

/** The cover of the case opens over the photo of the card, with the same slanted edge */
function openCover() {
  const cover = caseCover();
  if (!cover) return;
  const lean = (cover.offsetHeight * LEAN * 100) / cover.offsetWidth;
  const edge = (x: number) => `polygon(${-lean}% 0%, ${x + lean}% 0%, ${x}% 100%, ${-lean}% 100%)`;
  document.documentElement.animate(
    { clipPath: [edge(-lean), edge(100)] },
    {
      duration: 620,
      delay: 60,
      easing: "cubic-bezier(.77,0,.175,1)",
      fill: "both",
      pseudoElement: "::view-transition-new(cover)",
    },
  );
}

/** The bar crosses the screen and leaves the new page behind it */
function crossScreen(samePage: boolean) {
  const width = innerWidth;
  const height = innerHeight;
  const lean = height * LEAN;
  const thickness = Math.max(40, width * 0.12);
  // Half way, the edge of the new page is right behind the middle of the bar
  const middle = (width - lean - thickness) / 2;
  const page = (x: number) =>
    `polygon(${-lean}px 0px, ${x + lean}px 0px, ${x}px ${height}px, ${-lean}px ${height}px)`;
  const band = (from: number, to: number) =>
    `polygon(${from + lean}px 0px, ${to + lean}px 0px, ${to}px ${height}px, ${from}px ${height}px)`;
  const animate = (keyframes: PropertyIndexedKeyframes, pseudoElement: string) =>
    document.documentElement.animate(keyframes, {
      duration: width < 768 ? 560 : 680,
      easing: "cubic-bezier(.62,0,.16,1)",
      fill: "both",
      pseudoElement,
    });

  animate({ clipPath: [page(-lean), page(width)] }, "::view-transition-new(root)");
  animate(
    { transform: ["none", `translateX(${samePage ? 0 : width * 0.06}px)`] },
    "::view-transition-old(root)",
  );
  animate(
    {
      clipPath: [band(-lean - 2, -lean), band(middle, middle + thickness), band(width, width + 2)],
    },
    "::view-transition-new(change-bar)",
  );
}

/* ── Change of language ── */

/** Both languages have the same pieces in the same order, so a piece can be found again by its number */
const pieces = () =>
  visible(document.querySelector(".brand-theme main") ?? document, "h1, h2, h3, img, p, li, video");

/** Remembers what is being read. The function it returns puts it back at the same height. */
export function holdPlace(): () => void {
  const before = pieces();
  const index = before.findIndex((el) => rect(el).top >= MENU_HEIGHT);
  const top = index < 0 ? 0 : rect(before[index]).top;
  const progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const atTop = scrollY < 8;
  return () => {
    const after = pieces();
    const same = index >= 0 && after.length === before.length;
    const y = same
      ? scrollY + rect(after[index]).top - top
      : progress * (document.documentElement.scrollHeight - innerHeight);
    scrollTo({ top: atTop ? 0 : y, behavior: "instant" });
  };
}

/** Names what is on screen, so that the photos and the chosen language move instead of fading */
function namePieces() {
  const named: HTMLElement[] = [];
  const name = (el: HTMLElement | null, value: string, group?: string) => {
    if (!el || named.includes(el)) return;
    el.style.setProperty("view-transition-name", value);
    if (group) el.style.setProperty("view-transition-class", group);
    named.push(el);
  };

  name(document.querySelector("header [data-switch=lang] [aria-pressed=true]"), "language");
  pieces().forEach((el, i) => {
    // Paw Royalty's detail lies over its screenshot, so both stay in the page
    if (!el.matches("img, video") || el.closest(".lift")) return;
    const piece = clippingFrame(el);
    const size = rect(piece);
    const image = rect(el);
    if (piece !== el && size.width * size.height > image.width * image.height * 1.3) return;
    if (size.bottom > MENU_HEIGHT && size.top < innerHeight) name(piece, `piece-${i}`, "piece");
  });

  return () =>
    named.forEach((el) => {
      el.style.removeProperty("view-transition-name");
      el.style.removeProperty("view-transition-class");
    });
}

/** The nearest box that crops the picture, or the picture itself */
function clippingFrame(el: HTMLElement) {
  let frame = el.parentElement;
  for (let i = 0; frame && i < 3; i++, frame = frame.parentElement) {
    if (getComputedStyle(frame).overflowX !== "visible") return frame;
  }
  return el;
}
