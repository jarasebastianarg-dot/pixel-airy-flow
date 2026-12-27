import { LocalLink } from "@/components/LocalLink";
import { focusRing } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";
import { getCase } from "@/lib/caseStudies";

/**
 * Two projects that show the two things the headline promises. The pictures are never cut:
 * the ground is their own background color, and fills what is left of the tile.
 */
const works = [
  { slug: "paw-royalty", src: "/media/paw-royalty/thumbnail.webp", ground: "#D3ECFF" },
  { slug: "b-way", src: "/work/b-way/box-sonic.webp", ground: "#CCCCCC" },
] as const;

/** The first screen shows who he is and what he makes: his portrait and two whole projects */
export function HeroWork() {
  const { t } = useLanguage();
  return (
    <div className="hero-work">
      <div className="hero-portrait photo-cut">
        <img
          src="/media/portrait-1200.webp"
          srcSet="/media/portrait-800.webp 800w, /media/portrait-1200.webp 1200w"
          sizes="(min-width: 1024px) 620px, 100vw"
          alt={t.hero.portraitAlt}
          width={1200}
          height={1200}
          fetchPriority="high"
        />
      </div>
      {works.map(({ slug, src, ground }) => {
        const { client, href } = getCase(slug);
        return (
          <LocalLink key={slug} to={href} className={`group hero-project ${focusRing}`}>
            <span className="work-shot" style={{ background: ground }}>
              <img src={src} alt="" width={1600} height={1200} />
            </span>
            <span className="hero-caption">
              <strong>{client}</strong> {t.hero.works[slug]}
            </span>
          </LocalLink>
        );
      })}
    </div>
  );
}
