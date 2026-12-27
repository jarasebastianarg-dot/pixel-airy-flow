/** The arrow after a link. It never falls alone on the next line, and screen readers skip it. */
export function Arrow({ children = "→" }: { children?: string }) {
  return <span aria-hidden="true">{`\u00a0${children}`}</span>;
}
