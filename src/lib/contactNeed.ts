import type { Need } from "@/components/site/ContactForm";

let picked: Need = "";

/** Remembers what the visitor needs while the page changes, so the form on the home already has it */
export function pickNeed(need: Need) {
  picked = need;
}

/** What was picked on another page. It is used once. */
export function takeNeed(): Need {
  const need = picked;
  picked = "";
  return need;
}
