/** Sebastián's mark. Decorative: put the name next to it or on the link around it. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-36.4 0 146.9 100" aria-hidden="true" className={`fill-brand ${className}`}>
      <path d="M-25 64.5C-24.87 64.2 -24.58 64 -24.26 64L7.01 64C7.58 64 7.97 64.58 7.75 65.1L-6.4 99.5C-6.52 99.8 -6.81 100 -7.14 100L-23.43 100C-31.14 100 -36.38 92.18 -33.45 85.05Z" />
      <path d="M99.13 35.5C99 35.8 98.71 36 98.39 36L67.12 36C66.55 36 66.16 35.42 66.38 34.9L80.53 0.5C80.65 0.2 80.94 0 81.27 0L97.56 0C105.27 0 110.51 7.82 107.58 14.95Z" />
      <path d="M39.86 3.1C40.63 1.22 42.45 0 44.48 0L72.94 0C73.51 0 73.89 0.58 73.68 1.1L34.27 96.9C33.5 98.78 31.68 100 29.65 100L1.19 100C0.62 100 0.24 99.42 0.45 98.9Z" />
    </svg>
  );
}
