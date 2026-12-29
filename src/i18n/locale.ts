import type { Lang } from "./dictionary";
import { landingByPath } from "@/lib/landings";

/**
 * The URL decides the language: everything under /es is Spanish, the rest is English.
 * Each page exists at both addresses so search engines can index both languages.
 */
export const ES_PREFIX = "/es";

/** Pages with a different name in each language, besides the keyword landing pages */
const named: Record<Lang, string>[] = [{ en: "/for-agencies", es: "/es/para-agencias" }];

export function langFromPath(pathname: string): Lang {
  return pathname === ES_PREFIX || pathname.startsWith(`${ES_PREFIX}/`) ? "es" : "en";
}

/** The English path of any path ("/es/projects/x" -> "/projects/x", "/es" -> "/") */
export function basePath(pathname: string): string {
  if (pathname === ES_PREFIX) return "/";
  if (pathname.startsWith(`${ES_PREFIX}/`)) return pathname.slice(ES_PREFIX.length);
  return pathname;
}

/** The same page in the given language ("/projects/x" + es -> "/es/projects/x") */
export function localizePath(path: string, lang: Lang): string {
  const [pathOnly, hash] = path.split("#");
  // Some pages have their own address in each language
  const own =
    landingByPath(pathOnly || "/")?.[lang].path ??
    named.find((page) => page.en === pathOnly || page.es === pathOnly)?.[lang];
  if (own) return hash !== undefined ? `${own}#${hash}` : own;
  const base = basePath(pathOnly || "/");
  const localized = lang === "es" ? (base === "/" ? ES_PREFIX : `${ES_PREFIX}${base}`) : base;
  return hash !== undefined ? `${localized}#${hash}` : localized;
}
