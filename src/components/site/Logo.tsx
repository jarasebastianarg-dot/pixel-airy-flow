/**
 * The three separate pieces of Sebastián's mark, on a grid: a straight bar and two caps with one
 * curve each. The bar and the caps are equally wide, and the caps are the same shape turned 180°. The opening of the site moves them one by one.
 */
export const logo = {
  viewBox: "0 0 146.667 100",
  /** The upper cap is the lower one turned half a circle around this point */
  center: { x: 73.333, y: 50 },
  low: "M20 100A20 20 0 0 1 2.353 70.588L13.333 50L46.667 50Z",
  bar: "M83.333 0L116.667 0L63.333 100L30 100Z",
  high: "M126.667 0A20 20 0 0 1 144.314 29.412L133.333 50L100 50Z",
  grid: {
    /** The edges of the mark and the line where each cap ends */
    heights: [0, 50, 100],
    /** Where the sides of the three pieces meet the bottom of the mark */
    feet: [-13.333, 20, 30, 63.333, 73.333, 106.667],
    /** How far the sides move for each unit of height */
    lean: 8 / 15,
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
