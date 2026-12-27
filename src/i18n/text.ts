import { useMemo } from "react";
import type { Lang } from "./dictionary";
import { useLanguage } from "./LanguageContext";

/** A text of the site: one string when both languages say the same, or one per language */
export type Text = string | { en: string; es: string };

/** The same content with every text already in one language */
export type Localized<T> = T extends { en: infer Value; es: unknown }
  ? Value
  : T extends readonly (infer Item)[]
    ? Localized<Item>[]
    : T extends object
      ? { [Key in keyof T]: Localized<T[Key]> }
      : T;

export function localize<T>(value: T, lang: Lang): Localized<T> {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang)) as Localized<T>;
  if (value && typeof value === "object") {
    if ("en" in value && "es" in value) return value[lang] as Localized<T>;
    return Object.fromEntries(
      Object.entries(value).map(([key, v]) => [key, localize(v, lang)]),
    ) as Localized<T>;
  }
  return value as Localized<T>;
}

/** Content from src/content in the language of the page */
export function useLocalized<T>(value: T): Localized<T> {
  const { lang } = useLanguage();
  return useMemo(() => localize(value, lang), [value, lang]);
}
