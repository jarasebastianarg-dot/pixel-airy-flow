import { logo, LogoGrid } from "@/components/site/Logo";
import { useLanguage } from "@/i18n/LanguageContext";

/**
 * The first thing a visitor sees on the home, once per visit: his mark is drawn on its guides and
 * put together piece by piece, each piece with one thing he does. Then the bar opens the page and
 * the mark goes to its place in the menu.
 * It is CSS alone (src/styles/opening.css) and starts from the script in <head> (src/lib/theme.ts),
 * so it never waits for the rest of the page.
 */
export function Opening() {
  const { t } = useLanguage();
  const [low, bar, high] = t.opening;
  return (
    <div className="opening" aria-hidden>
      <div className="opening-ground" />
      <svg className="opening-mark" viewBox={logo.viewBox}>
        <LogoGrid className="opening-guides" />
        {[logo.low, logo.bar, logo.high].map((piece) => (
          <path key={piece} className="opening-outline" d={piece} pathLength={1} />
        ))}
        <path className="opening-piece opening-low" d={logo.low} />
        <path className="opening-piece opening-bar" d={logo.bar} />
        {/* Turns around the center of the mark */}
        <g transform={`translate(${logo.center.x} ${logo.center.y})`}>
          <g className="opening-high">
            <path
              className="opening-piece"
              d={logo.high}
              transform={`translate(${-logo.center.x} ${-logo.center.y})`}
            />
          </g>
        </g>
      </svg>
      <div className="opening-words brand-display">
        {[low, bar, high].map((words) => (
          <p key={words}>
            <span>{words}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
