/**
 * A picture and its 800 px version for phones ("cover.webp" and "cover-800.webp"), as a `srcset`.
 * Every picture that uses this needs both files in /public.
 */
export const withPhoneVersion = (src: string, width: number) =>
  `${src.replace(/\.webp$/, "-800.webp")} 800w, ${src} ${width}w`;
