/** Plays the opening of the home again. The first time it starts from the script in <head> (theme.ts). */
export function playOpening() {
  const root = document.documentElement;
  delete root.dataset.intro;
  delete root.dataset.opening;
  scrollTo({ top: 0, behavior: "instant" });
  void root.offsetWidth; // so that the browser starts it from the beginning
  root.dataset.opening = "";
  root.dataset.intro = "";
}
