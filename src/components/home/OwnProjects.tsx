import type { ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { logo, LogoGrid } from "@/components/site/Logo";
import { focusRing } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Dict } from "@/i18n/dictionary";
import { playOpening } from "@/lib/opening";

/**
 * What he builds for himself. The finance app (`own.items.finance`) shows up here once there is a
 * picture of the real thing. Never use a picture with his own amounts.
 */
const projects: { id: keyof Dict["own"]["items"]; picture: () => ReactNode }[] = [
  { id: "site", picture: SitePicture },
];

export function OwnProjects() {
  const { t } = useLanguage();
  return (
    <section className="flex flex-col gap-7 pt-16 md:gap-9 md:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-x-20 gap-y-4 px-2">
        <h2 className="brand-display text-[clamp(40px,5vw,64px)] leading-none">{t.own.heading}</h2>
        <p className="max-w-[460px] text-[17px] leading-relaxed text-muted-foreground">
          {t.own.intro}
        </p>
      </div>
      <div className="own-projects">
        {projects.map(({ id, picture: Picture }) => {
          const copy = t.own.items[id];
          return (
            <article key={id} className="own-project">
              <Picture />
              <div className="flex flex-col gap-3">
                <p className="text-base text-muted-foreground">{copy.kind}</p>
                <h3 className="brand-display text-balance text-[clamp(30px,3vw,44px)] leading-[1.02]">
                  {copy.title}
                </h3>
                <p className="max-w-[540px] text-lg leading-normal text-muted-foreground">
                  {copy.text}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** The mark on its guides, as in the opening of the site, and a way to see the opening again */
export function SitePicture() {
  const { t } = useLanguage();
  return (
    <div className="own-picture own-site">
      <svg viewBox={logo.viewBox} aria-hidden="true">
        <LogoGrid />
        <path d={logo.low} />
        <path d={logo.bar} />
        <path d={logo.high} />
      </svg>
      <button type="button" onClick={playOpening} className={focusRing}>
        <RotateCcw aria-hidden className="h-4 w-4" />
        {t.own.items.site.action}
      </button>
    </div>
  );
}
