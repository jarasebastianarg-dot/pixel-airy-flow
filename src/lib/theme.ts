import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "theme";
const INTRO_KEY = "intro";

/**
 * Runs in <head> before the first paint. Dark is the default, so only light needs marking.
 * data-opening starts the movement of the first screen (src/styles/motion.css), unless the
 * address leads to a section further down. The router runs the script again on each change of page,
 * when the document is no longer loading.
 * data-intro starts the opening of the home, once per visit (src/styles/opening.css). Any key,
 * click or scroll ends it.
 */
export const themeScript = `try{if(localStorage.getItem("${STORAGE_KEY}")==="light")document.documentElement.dataset.theme="light"}catch(e){}if(document.readyState==="loading"&&!location.hash){document.documentElement.dataset.opening="";if(/^\\/(es\\/?)?$/.test(location.pathname)){var seen;try{seen=sessionStorage.getItem("${INTRO_KEY}");sessionStorage.setItem("${INTRO_KEY}","1")}catch(e){}if(!seen){document.documentElement.dataset.intro="";["pointerdown","keydown","wheel","touchmove"].forEach(function(n){addEventListener(n,function(){var d=document.documentElement.dataset,o=document.querySelector(".opening");if(d.intro===""&&o&&getComputedStyle(o).visibility==="visible")d.intro="skip"},{passive:true})})}}}`;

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
