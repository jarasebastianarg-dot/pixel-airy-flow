import type { AnyRouter } from "@tanstack/react-router";
import { localizePath } from "@/i18n/locale";
import { change, holdPlace } from "./change";
import { prefersCalm } from "./geometry";

type Scenes = typeof import("./scenes");
let scenes: Scenes | undefined;
let connected = false;

/**
 * Joins the router and the motion of the site. It runs once, in the browser, after the first
 * page is ready to use. The first screen of a visit moves with CSS alone (see motion.css);
 * the library for the rest loads afterwards, so it never delays the page.
 */
export function connectMotion(router: AnyRouter) {
  if (connected) return;
  connected = true;

  void import("./scenes").then((module) => {
    scenes = module;
    scenes.start("still");
  });

  let goingBack = false;
  router.history.subscribe(({ action }: { action: { type: string } }) => {
    goingBack = action.type !== "PUSH" && action.type !== "REPLACE";
  });
  // What is moving gets to its place before its text or picture changes
  router.subscribe("onBeforeNavigate", () => {
    delete document.documentElement.dataset.opening;
    scenes?.finishRunning();
  });

  let photo: HTMLImageElement | null = null;
  document.addEventListener(
    "click",
    (e) => {
      const link = e.target instanceof Element ? e.target.closest("a[href*='/projects/']") : null;
      // The panels of the first screen are cut, so their picture cannot grow into the cover
      photo = link && !link.matches("[data-panel]") ? link.querySelector("img") : null;
    },
    { capture: true },
  );

  // The router hands over the function that draws the next page and puts the scroll in its place
  router.startViewTransition = async (draw) => {
    const from = router.state.resolvedLocation;
    const to = router.latestLocation;
    const back = goingBack;
    const clicked = photo?.isConnected ? photo : null;
    goingBack = false;
    photo = null;

    if (!from || from.pathname === to.pathname) return draw();
    if (localizePath(from.pathname, "en") === localizePath(to.pathname, "en")) {
      const returnToPlace = back ? undefined : holdPlace();
      return change("lang", async () => {
        await draw();
        returnToPlace?.();
        scenes?.start("still");
      });
    }
    if (back) {
      await draw();
      scenes?.start("still");
      return;
    }

    if (clicked) scenes?.showNow(clicked);
    const kind = clicked ? "cover" : "cut";
    return change(
      kind,
      async () => {
        await draw();
        // Under the bar the page is already at its section, without scrolling to it
        document.getElementById(to.hash)?.scrollIntoView({ behavior: "instant" });
        scenes?.start(to.hash ? "still" : kind);
        if (clicked) await coverReady();
      },
      clicked,
    );
  };
}

/** Waits a moment for the photo of the case, so the cover does not open empty */
async function coverReady() {
  const cover = document.querySelector<HTMLImageElement>(".brand-theme main header img");
  if (!cover || prefersCalm()) return;
  await Promise.race([
    cover.decode().catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 350)),
  ]);
}
