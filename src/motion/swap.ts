import { cutPath, LEAN, prefersCalm } from "./geometry";

/**
 * Call it right before a picture changes (tabs, slides): the new one opens over the old one
 * behind the slanted edge.
 */
export function swapImage(img: HTMLImageElement | null | undefined, back: boolean) {
  const frame = img?.parentElement;
  if (!img || !frame || prefersCalm()) return;
  const { offsetWidth: width, offsetHeight: height } = img;

  // A copy of the old picture stays on top while the new one arrives below
  const old = img.cloneNode() as HTMLImageElement;
  old.removeAttribute("loading");
  old.alt = "";
  old.setAttribute("aria-hidden", "true");
  Object.assign(old.style, {
    position: "absolute",
    left: `${img.offsetLeft}px`,
    top: `${img.offsetTop}px`,
    width: `${width}px`,
    height: `${height}px`,
    pointerEvents: "none",
  });
  frame.append(old);

  const lean = height * LEAN;
  /** What is left of the old picture when the edge is at x */
  const rest = (x: number) =>
    back
      ? cutPath(height, x)
      : `polygon(${x + lean}px 0px, ${width + lean}px 0px, ${width + lean}px ${height}px, ${x}px ${height}px)`;
  const [from, to] = back ? [width, -lean - 2] : [-lean, width];

  const timeout = new Promise((done) => setTimeout(done, 600));
  setTimeout(async () => {
    await Promise.race([img.decode().catch(() => {}), timeout]);
    old.animate(
      { clipPath: [rest(from), rest(to)] },
      { duration: 700, easing: "cubic-bezier(.77,0,.175,1)", fill: "forwards" },
    ).onfinish = () => old.remove();
  });
}
