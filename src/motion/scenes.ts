/*
 * What moves inside each page. One idea: the slanted bar of the logo cuts the screen and opens
 * the next thing.
 *   cut    photos open behind a slanted edge
 *   lean   titles rise line by line and straighten up from the slant of the bar
 *   deal   the pages of a manual or the bottles of a store are dealt onto the table
 *   build  what was built is built again: the Build logo, the webinar numbers, Paw's detail
 *
 * Not everything moves. Each page has its opening, its result (in the cases) and one moment that
 * explains the work. Texts, tables, lists and comparisons are simply there.
 * Nothing is hidden by the page's own CSS: if this file fails, everything is visible.
 * "Reduce motion" turns it off.
 */
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ANGLE, cutPath, LEAN, prefersCalm, rect, visible } from "./geometry";

gsap.registerPlugin(ScrollTrigger, CustomEase);
ScrollTrigger.config({ ignoreMobileResize: true });
/** Arrives and settles */
const RISE = CustomEase.create("rise", "0.16,1,0.3,1");
/** Crosses the screen */
const CUT = CustomEase.create("cut", "0.77,0,0.175,1");

/** How the visitor got to the page. "still" leaves the first screen as it is. */
export type Arrival = "cover" | "cut" | "still";

type Timeline = gsap.core.Timeline;
type Scene = {
  el: Element;
  show: () => void;
  play: () => Timeline;
  timeline?: Timeline;
  trigger?: ScrollTrigger;
};

let context: gsap.Context | undefined;
let cleanups: (() => void)[] = [];
const waiting = new Set<Scene>();
const running = new Set<Timeline>();

/** Prepares the page that has just been drawn */
export function start(arrival: Arrival) {
  stop();
  const main = document.querySelector<HTMLElement>(".brand-theme main");
  if (!main || prefersCalm()) return;
  try {
    context = gsap.context(() => {
      openPage(main, arrival);
      drawSteps(main);
      openSummary(main);
      explainWork(main);
      openPhotos(main);
      moveScreenshots(main);
    });
  } catch (error) {
    console.error(error);
    stop();
  }
  // Photos and answers change the height of the page after it is drawn
  let timer = 0;
  const size = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  });
  size.observe(main);
  cleanups.push(() => {
    size.disconnect();
    clearTimeout(timer);
  });
}

/** What is moving gets to its place now */
export function finishRunning() {
  for (const timeline of [...running]) timeline.progress(1);
}

/** Shows something that was clicked before its scene had played */
export function showNow(el: Element) {
  for (const scene of [...waiting]) if (scene.el === el || scene.el.contains(el)) scene.show();
}

/** Everything in its final place, at once */
function finish() {
  for (const scene of [...waiting]) scene.show();
  finishRunning();
  cleanups.forEach((cleanup) => cleanup());
  cleanups = [];
}

function stop() {
  finish();
  context?.revert();
  context = undefined;
  running.clear();
}

matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
  if (e.matches) stop();
});
addEventListener("beforeprint", finish);

// Safety net: whatever is on screen and still waiting when the scroll rests, plays
let rest = 0;
addEventListener(
  "scroll",
  () => {
    clearTimeout(rest);
    rest = window.setTimeout(() => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      for (const scene of [...waiting]) {
        const { top, bottom } = rect(scene.el);
        if (bottom < 0) scene.play().progress(1);
        else if (top < innerHeight * (atEnd ? 1 : 0.8)) scene.play();
      }
    }, 220);
  },
  { passive: true },
);

/* ── When things play ── */

const isBelow = (el: Element) => rect(el).top > innerHeight * 0.9;

function newTimeline(onComplete?: () => void) {
  const timeline: Timeline = gsap.timeline({
    onComplete: () => {
      running.delete(timeline);
      onComplete?.();
    },
  });
  running.add(timeline);
  return timeline;
}

/** Prepares a scene now and plays it once, when its element is reached */
function when(
  el: Element,
  build: (timeline: Timeline) => void,
  { hide = [], at = 84 }: { hide?: HTMLElement[]; at?: number } = {},
) {
  const unhide = () => hide.forEach((h) => (h.style.opacity = ""));
  hide.forEach((h) => (h.style.opacity = "0"));
  el.setAttribute("data-motion", "waiting");
  const leave = () => {
    waiting.delete(scene);
    scene.trigger?.kill();
    unhide();
  };
  const scene: Scene = {
    el,
    show: () => {
      leave();
      el.removeAttribute("data-motion");
    },
    play: () => {
      if (scene.timeline) return scene.timeline;
      leave();
      const timeline = newTimeline(() => el.removeAttribute("data-motion"));
      scene.timeline = timeline;
      el.setAttribute("data-motion", "playing");
      try {
        build(timeline);
      } catch (error) {
        console.error(error);
        timeline.progress(1);
      }
      return timeline;
    },
  };
  waiting.add(scene);
  scene.trigger = ScrollTrigger.create({
    trigger: el,
    start: `clamp(top ${at}%)`,
    once: true,
    onEnter: () => {
      const timeline = scene.play();
      // Jumped over: already in place
      if (rect(el).bottom < 0) timeline.progress(1);
    },
  });
}

/** Moves with the scroll */
function along(el: Element, animation: gsap.core.Animation, start: string, end: string) {
  ScrollTrigger.create({ trigger: el, start, end, scrub: 0.4, animation });
}

/* ── Building blocks ── */

/** Opens a picture behind the slanted edge */
function cutIn(timeline: Timeline, img: HTMLElement, at = 0) {
  const { offsetWidth: width, offsetHeight: height } = img;
  const edge = { x: -height * LEAN - 2 };
  let open = false; // once open, or switched off, it is never clipped again
  const draw = () => {
    if (!open) img.style.clipPath = cutPath(height, edge.x);
  };
  const done = () => {
    open = true;
    img.style.clipPath = "";
  };
  draw();
  cleanups.push(done);
  timeline.to(edge, { x: width + 2, duration: 1, ease: CUT, onUpdate: draw, onComplete: done }, at);
  timeline.fromTo(
    img,
    { objectViewBox: "inset(5.4%)" },
    { objectViewBox: "inset(0%)", duration: 1.25, ease: RISE, clearProps: "objectViewBox" },
    at,
  );
}

/**
 * Splits a title into the lines it has on screen. The original nodes go back afterwards,
 * so React keeps working with them.
 */
function splitLines(el: HTMLElement) {
  if (!el.textContent?.trim()) return null;
  const original = [...el.childNodes];
  const words = el.textContent.split(/[ \n]+/).filter(Boolean);
  const spans = words.map((word) => {
    const span = document.createElement("span");
    span.textContent = word;
    if (word.includes("B-WAY")) span.style.whiteSpace = "nowrap"; // see NoBreak.tsx
    return span;
  });
  el.replaceChildren(...spans.flatMap((span) => [span, document.createTextNode(" ")]));

  const lines: { top: number; words: string[] }[] = [];
  for (const span of spans) {
    const line = lines.at(-1);
    if (line && Math.abs(line.top - span.offsetTop) < 8) line.words.push(span.textContent!);
    else lines.push({ top: span.offsetTop, words: [span.textContent!] });
  }
  const rows = lines.map((line) => {
    const row = document.createElement("span");
    row.className = "motion-line";
    row.textContent = line.words.join(" ");
    return row;
  });
  const masks = rows.map((row) => {
    const mask = document.createElement("span");
    mask.className = "motion-mask";
    mask.append(row);
    return mask;
  });
  el.replaceChildren(...masks.flatMap((mask) => [mask, document.createTextNode(" ")]));

  let restored = false;
  const restore = () => {
    if (!restored) el.replaceChildren(...original);
    restored = true;
  };
  return { rows, restore };
}

/** Titles: each line rises from behind its base and straightens up from the slant of the bar */
function lean(timeline: Timeline, el: HTMLElement, at: number, duration: number) {
  const lines = splitLines(el);
  el.style.opacity = "";
  if (!lines) return;
  cleanups.push(lines.restore);
  timeline.fromTo(
    lines.rows,
    { yPercent: 112, skewX: -ANGLE * 0.6 },
    { yPercent: 0, skewX: 0, duration, ease: RISE, stagger: 0.09 },
    at,
  );
  timeline.call(lines.restore, undefined, ">");
}

const FIGURE = /^(\D*)(\d[\d.,]*)([\s\S]*)$/;

/** Figures count up to the exact text that was there */
function count(timeline: Timeline, el: HTMLElement, at: number) {
  const text = el.textContent ?? "";
  const node = el.firstChild;
  const match = FIGURE.exec(text);
  if (!match || node?.nodeType !== Node.TEXT_NODE || el.childNodes.length > 1) return;
  const [, before, figure, after] = match;
  const decimals = /([.,])(\d{1,2})$/.exec(figure);
  const places = decimals?.[2].length ?? 0;
  const progress = { value: 0 };
  let ended = false;
  const draw = () => {
    if (ended) return;
    const value = progress.value.toFixed(places).replace(".", decimals?.[1] ?? "");
    node.nodeValue = before + value + after;
  };
  const done = () => {
    ended = true;
    node.nodeValue = text;
    el.style.minWidth = "";
  };
  el.style.minWidth = `${el.offsetWidth}px`;
  draw();
  cleanups.push(done);
  timeline.to(
    progress,
    {
      value: Number(figure.replace(/[.,]/g, "")) / 10 ** places,
      duration: 1.4,
      ease: "power3.out",
      onUpdate: draw,
      onComplete: done,
    },
    at,
  );
}

/** The Build logo goes up like one of their stands: piece by piece, the dot last */
function assemble(timeline: Timeline, logo: Element, at = 0) {
  const paths = [...logo.querySelectorAll<SVGPathElement>("svg path")];
  const dot = paths.filter((p) => p.getAttribute("fill") === "#FF5546");
  const body = paths.filter((p) => !dot.includes(p));
  const text = logo.querySelector("svg text");
  timeline.fromTo(
    body,
    { y: (i: number) => (i % 2 ? 90 : -90), opacity: 0 },
    { y: 0, opacity: 1, duration: 0.95, ease: RISE, stagger: 0.055, clearProps: "all" },
    at,
  );
  timeline.fromTo(
    dot,
    { y: -70, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, ease: "back.out(1.6)", clearProps: "all" },
    ">-0.35",
  );
  if (text) {
    timeline.fromTo(
      text,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, clearProps: "opacity" },
      "<0.1",
    );
  }
}

/** Pages and bottles, dealt from the place of the first one */
function deal(timeline: Timeline, items: HTMLElement[]) {
  const first = rect(items[0]);
  const step = Math.min(0.09, 0.4 / items.length);
  items.forEach((item, i) => {
    const { left, top } = rect(item);
    timeline.fromTo(
      item,
      {
        x: (first.left - left) * 0.5 - 24,
        y: 48 + (first.top - top) * 0.2,
        rotation: i === 0 ? -2 : i % 2 ? 4 : -3,
        opacity: 0,
      },
      { x: 0, y: 0, rotation: 0, duration: 1.1, ease: RISE, clearProps: "transform" },
      i * step,
    );
    timeline.to(
      item,
      { opacity: 1, duration: 0.12, ease: "none", clearProps: "opacity" },
      i * step,
    );
  });
}

/* ── Scenes ── */

/** First screen of a page reached from another one */
function openPage(main: HTMLElement, arrival: Arrival) {
  if (arrival === "still" || scrollY > 40) return;
  const lead = arrival === "cut" ? 0.2 : 0.12; // waits for the change of page to be under way
  const cover = main.querySelector<HTMLElement>("header");
  const logo = cover?.querySelector(".build-pieces");
  const title = main.querySelector<HTMLElement>("h1");
  const timeline = newTimeline();
  if (logo && arrival === "cover") assemble(timeline, logo, 0.42);
  if (!title || rect(title).top > innerHeight) return;

  lean(timeline, title, cover ? lead : 0, 1.15);
  const siblings = [...title.parentElement!.children];
  const after = cover
    ? [...(title.parentElement!.nextElementSibling?.children ?? [])]
    : siblings.slice(siblings.indexOf(title) + 1);
  const rest = [title.previousElementSibling, ...after].filter(
    (el) => el && rect(el).top < innerHeight,
  );
  timeline.fromTo(
    rest,
    { opacity: 0 },
    { opacity: 1, duration: 0.7, ease: "power1.out", stagger: 0.07, clearProps: "opacity" },
    lead + 0.45,
  );
}

/** "How I work" on the home: one line that advances with the reader, orange at the signed contract */
function drawSteps(main: HTMLElement) {
  const steps = visible(main, "[data-steps] > li");
  if (!steps.length || !isBelow(steps[0])) return;
  steps.forEach((step) => step.classList.add("motion-step"));
  cleanups.push(() => steps.forEach((step) => step.classList.remove("motion-step")));
  const from = { "--line": 0 };
  const to = { "--line": 1, ease: "none", duration: 1 };
  if (innerWidth < 768) {
    steps.forEach((step) => along(step, gsap.fromTo(step, from, to), "top 92%", "top 55%"));
  } else {
    const timeline = gsap.timeline();
    steps.forEach((step) => timeline.fromTo(step, from, to));
    along(steps[0].parentElement!, timeline, "top 88%", "top 38%");
  }
}

/** Starting point, contribution, result: the bar crosses and opens the result */
function openSummary(main: HTMLElement) {
  const summary = main.querySelector<HTMLElement>(".summary");
  if (!summary || !isBelow(summary)) return;
  const work = visible(summary, ".summary-work > div");
  const panel = summary.querySelector<HTMLElement>(".summary-result")!;
  const label = panel.querySelector<HTMLElement>("h2")!;
  const headline = panel.querySelector<HTMLElement>(".summary-headline")!;
  const detail = panel.querySelector<HTMLElement>(".summary-detail")!;

  // The panel waits outside: on the right on a computer, below on the rest (see pages.css)
  const stacked = innerWidth <= 1080;
  const x = stacked ? "0px" : `${summary.offsetWidth * 0.75}px`;
  const y = stacked ? `${panel.offsetHeight + 40}px` : "0px";
  gsap.set(panel, { "--panel-x": x, "--panel-y": y, "--bar-x": x, "--bar-y": y });

  when(
    summary,
    (timeline) => {
      work.forEach((el, i) =>
        timeline.fromTo(
          el,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.7, ease: RISE, clearProps: "opacity,transform" },
          i * 0.22,
        ),
      );
      timeline.to(
        panel,
        {
          "--panel-x": "0px",
          "--panel-y": "0px",
          "--bar-x": "0px",
          "--bar-y": "0px",
          duration: 1.1,
          ease: CUT,
          clearProps: "--panel-x,--panel-y,--bar-x,--bar-y",
        },
        0.12,
      );
      headline.style.opacity = "0";
      timeline.call(() => lean(newTimeline(), headline, 0, 1.05), undefined, 0.8);
      timeline.fromTo(
        label,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, clearProps: "opacity" },
        0.8,
      );
      timeline.fromTo(
        detail,
        { opacity: 0 },
        { opacity: 1, duration: 0.7, clearProps: "opacity" },
        1.15,
      );
    },
    { hide: [...work, label, headline, detail], at: 74 },
  );
}

/** The one moment of each case that explains the work */
function explainWork(main: HTMLElement) {
  // Build: the logo, on its main tile
  const logo = main.querySelector(".build-tile.build-pieces");
  if (logo && isBelow(logo)) {
    when(logo, (timeline) => assemble(timeline, logo), { hide: visible(logo, "svg"), at: 72 });
  }

  // Xtendo: the pages of the manual and the numbers of the webinar
  const manual = main.querySelector(".manual-pages");
  if (manual && isBelow(manual)) {
    const pages = visible(manual, "figure");
    when(manual, (timeline) => deal(timeline, pages), { hide: pages });
  }
  for (const card of visible(main, ".numbers > *")) {
    if (!isBelow(card)) continue;
    const figures = visible(card, ".big, .number");
    const bars = visible(card, ".numbers-bar");
    when(
      card,
      (timeline) => {
        figures.forEach((el, i) => count(timeline, el, 0.05 + i * 0.12));
        bars.forEach((el, i) =>
          timeline.fromTo(
            el,
            { scaleX: 0, transformOrigin: "0 50%" },
            { scaleX: 1, duration: 1.2, ease: RISE, clearProps: "transform" },
            0.1 + i * 0.16,
          ),
        );
      },
      { hide: [...figures, ...bars], at: 78 },
    );
  }

  // Paw Royalty: the subscription leaves its place in the screenshot and comes to the front
  const page = main.querySelector<HTMLElement>(".lift-page");
  const detail = main.querySelector<HTMLElement>(".lift-detail");
  if (page && detail && isBelow(page)) {
    when(
      page,
      (timeline) => {
        const shot = rect(page.querySelector("img")!);
        const front = rect(detail);
        timeline.fromTo(
          page,
          { y: 90 },
          { y: 0, duration: 1.1, ease: RISE, clearProps: "transform" },
          0,
        );
        timeline.fromTo(
          detail,
          {
            // Where the subscription is inside the screenshot, as a share of its width
            x: shot.left + shot.width * 0.655 - (front.left + front.width / 2),
            y: shot.top + shot.width * 0.297 - (front.top + front.height / 2),
            scale: (shot.width * 0.27) / front.width,
            boxShadow: "0 0 0 rgba(3,14,26,0)",
          },
          {
            x: 0,
            y: 0,
            scale: 1,
            boxShadow: "0 24px 60px rgba(3,14,26,.42)",
            duration: 1.1,
            ease: CUT,
            clearProps: "transform,boxShadow",
          },
          0.6,
        );
        timeline.fromTo(
          detail,
          { opacity: 0 },
          { opacity: 1, duration: 0.2, ease: "none", clearProps: "opacity" },
          0.6,
        );
      },
      { hide: [detail], at: 70 },
    );
  }

  // Folkways: three bottles, and then their data
  const wines = main.querySelector(".wines");
  if (wines && isBelow(wines)) {
    const bottles = visible(wines, ":scope > li");
    when(
      wines,
      (timeline) => {
        deal(timeline, bottles);
        bottles.forEach((bottle, i) =>
          timeline.fromTo(
            visible(bottle, "h4, dl > div"),
            { opacity: 0, x: 18 },
            {
              opacity: 1,
              x: 0,
              duration: 0.6,
              ease: RISE,
              stagger: 0.08,
              clearProps: "opacity,transform",
            },
            0.45 + i * 0.14,
          ),
        );
      },
      { hide: bottles, at: 76 },
    );
  }
}

/**
 * Photos that open with the cut: the projects on the home and, in the cases without a moment of
 * their own (B-WAY and Elevate Local), the first row of pictures.
 */
function openPhotos(main: HTMLElement) {
  let photos = visible(main, "#works .work-main").filter(isBelow);
  const hasOwnScene = main.querySelector(".manual-pages, .build-pieces, .lift, .wines");
  if (main.querySelector(".summary") && !hasOwnScene) {
    const figures = visible(main, "figure img").filter(
      (img) => isBelow(img) && !img.closest(".shot-window"),
    );
    photos = figures.filter((img) => Math.abs(rect(img).top - rect(figures[0]).top) < 12);
  }
  let row = NaN;
  let place = 0;
  for (const photo of photos) {
    const { top } = rect(photo);
    place = Math.abs(top - row) < 12 ? place + 1 : 0;
    row = top;
    const delay = place * 0.09;
    when(photo, (timeline) => cutIn(timeline, photo, delay), { hide: [photo], at: 94 });
  }
}

/** A long page inside a window moves on with the reader, so more of it is seen */
function moveScreenshots(main: HTMLElement) {
  for (const shot of visible(main, ".shot-window")) {
    ScrollTrigger.create({
      trigger: shot,
      start: "top 55%",
      end: "bottom 10%",
      scrub: true,
      onUpdate: ({ progress }) => {
        const hidden = shot.scrollHeight - shot.clientHeight;
        shot.scrollTop = progress * Math.max(0, Math.min(hidden, shot.clientHeight * 1.1));
      },
    });
  }
}
