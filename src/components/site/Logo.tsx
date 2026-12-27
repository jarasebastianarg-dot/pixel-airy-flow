/**
 * The three separate pieces of Sebastián's mark, on a grid: the bar and the caps are equally wide,
 * and the two caps are the same shape turned 180°. The opening of the site moves them one by one.
 */
export const logo = {
  viewBox: "0 0 126.389 100",
  /** The upper cap is the lower one turned half a circle around this point */
  center: { x: 63.194, y: 50 },
  low: "M19.444 100A19.444 19.444 0 0 1 1.496 73.077L14.583 41.667L43.75 41.667Z",
  bar: "M64.459 11.966A19.444 19.444 0 0 1 82.407 0L98.611 0L61.93 88.034A19.444 19.444 0 0 1 43.981 100L27.778 100Z",
  high: "M106.944 0A19.444 19.444 0 0 1 124.893 26.923L111.806 58.333L82.639 58.333Z",
  grid: {
    /** The edges of the mark and the line where each cap ends */
    heights: [0, 41.667, 58.333, 100],
    /** Where the sides of the three pieces meet the bottom of the mark */
    feet: [-9.722, 19.444, 27.778, 56.944, 65.278, 94.444],
    /** How far the sides move for each unit of height */
    lean: 10 / 24,
  },
};

/** Sebastián's mark. Decorative: put the name next to it or on the link around it. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={logo.viewBox} aria-hidden="true" className={`fill-brand ${className}`}>
      <path d={logo.low} />
      <path d={logo.high} />
      <path d={logo.bar} />
    </svg>
  );
}

/** The lines the mark is built on. They go far beyond it, so the drawing must not hide its overflow. */
export function LogoGrid({ className = "" }: { className?: string }) {
  const { heights, feet, lean } = logo.grid;
  return (
    <g className={className}>
      {heights.map((y) => (
        <line key={y} x1={-900} x2={1000} y1={y} y2={y} pathLength={1} />
      ))}
      {feet.map((x) => (
        <line key={x} x1={x - 500 * lean} x2={x + 600 * lean} y1={600} y2={-500} pathLength={1} />
      ))}
    </g>
  );
}
