import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "theme";

/**
 * Runs in <head> before the first paint. Dark is the default, so only light needs marking.
 * data-opening starts the movement of the first screen (src/styles/motion.css), unless the
 * address leads to a section further down. The router runs the script again on each change of page,
 * when the document is no longer loading.
 */
export const themeScript = `try{if(localStorage.getItem("${STORAGE_KEY}")==="light")document.documentElement.dataset.theme="light"}catch(e){}if(document.readyState==="loading"&&!location.hash)document.documentElement.dataset.opening=""`;

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* private browsing: the choice lasts until the page is closed */
  }
  listeners.forEach((listener) => listener());
}

/** Light or dark for the pages that use .brand-theme (see src/styles.css) */
export function useTheme() {
  const theme = useSyncExternalStore<Theme>(subscribe, currentTheme, () => "dark");
  return { theme, setTheme };
}
