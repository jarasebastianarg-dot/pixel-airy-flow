import { LocalLink } from "@/components/LocalLink";
import { useLanguage } from "@/i18n/LanguageContext";
import { getCase, type CaseStudy } from "@/lib/caseStudies";

/** Crops made for a narrow, tall panel (public/work/home) */
const before: CaseStudy["slug"][] = ["b-way"];
const after: CaseStudy["slug"][] = ["folkways", "xtendo-global"];

/**
 * The first screen shows who he is and what he makes at the same time: his portrait between
 * panels of his work, all cut at the angle of the bar in his logo. The panel under the pointer
 * opens to show more of the project. The styles are in src/styles/home.css.
 */
export function HeroPanels() {
  const { t } = useLanguage();
  return (
    <div className="panels">
      <span aria-hidden className="panel panel-bar" />
      {before.map((slug) => (
        <WorkPanel key={slug} slug={slug} />
      ))}
      <div className="panel panel-portrait">
        <img
          src="/media/portrait-1200.webp"
          srcSet="/media/portrait-800.webp 800w, /media/portrait-1200.webp 1200w"
          sizes="(min-width: 1152px) 720px, 460px"
          alt={t.hero.portraitAlt}
          width={1200}
          height={1200}
          fetchPriority="high"
        />
      </div>
      {after.map((slug) => (
        <WorkPanel key={slug} slug={slug} />
      ))}
    </div>
  );
}

function WorkPanel({ slug }: { slug: CaseStudy["slug"] }) {
  const { client, href } = getCase(slug);
  return (
    // The picture is cut, so it cannot grow into the cover of the case: the page changes with the bar
    <LocalLink to={href} data-panel={slug} className="panel panel-work">
      <img
        src={`/work/home/hero-${slug.replace("-global", "")}.webp`}
        alt=""
        width={722}
        height={760}
      />
      <span className="panel-name">{client}</span>
    </LocalLink>
  );
}
