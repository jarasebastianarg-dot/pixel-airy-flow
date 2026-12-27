/** The slanted bar of the logo, which is behind every movement of the site */
const ANGLE = 28.07;
/** How much the bar leans, per pixel of height */
export const LEAN = Math.tan((ANGLE * Math.PI) / 180);
export { ANGLE };

/** Below this distance from the top, what was being read could be hidden behind the menu */
export const MENU_HEIGHT = 76;

export const prefersCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export const rect = (el: Element) => el.getBoundingClientRect();

/** The elements that are on the page and not hidden */
export const visible = (root: ParentNode, selector: string) =>
  [...root.querySelectorAll<HTMLElement>(selector)].filter((el) => el.getClientRects().length);

/** Slanted edge at x, for an element of this height: what is on its left shows */
export const cutPath = (height: number, x: number) => {
  const start = -height * LEAN - 2;
  return `polygon(${start}px -2px, ${x + height * LEAN}px -2px, ${x}px ${height + 2}px, ${start}px ${height + 2}px)`;
};
