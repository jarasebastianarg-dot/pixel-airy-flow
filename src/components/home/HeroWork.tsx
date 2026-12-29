import { LocalLink } from "@/components/LocalLink";
import { focusRing } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";
import { withPhoneVersion } from "@/lib/images";
import { getCase } from "@/lib/caseStudies";

/**
 * His strongest work, and what he does most: a brand system for a large company, a brand with its
 * store, and a store with its emails. What each picture shows is never cut.
 */
const works = [
  { slug: "xtendo-global", src: "/work/xtendo/manual-cover.webp", width: 1600, height: 900 },
  { slug: "paw-royalty", src: "/media/paw-royalty/thumbnail.webp", width: 1600, height: 1200 },
  { slug: "folkways", src: "/media/folkways/thumbnail.webp", width: 1600, height: 1200 },
] as const;

/** The first screen shows who he is and what he makes: his portrait and three projects */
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
      {works.map(({ slug, ...picture }) => {
        const { client, href } = getCase(slug);
        return (
          <LocalLink
            key={slug}
            to={href}
            className={`group hero-project hero-${slug} ${focusRing}`}
          >
            <span className="work-shot">
              <img
                {...picture}
                srcSet={withPhoneVersion(picture.src, picture.width)}
                sizes="(min-width: 1024px) 340px, (min-width: 640px) 40vw, 100vw"
                alt=""
              />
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
