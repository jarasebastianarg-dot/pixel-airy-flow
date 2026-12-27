import { useLanguage } from "@/i18n/LanguageContext";
import type { Dict } from "@/i18n/dictionary";

type Id = keyof Dict["own"]["items"];

/**
 * What he builds for himself. A project shows up here once it has a picture of the real thing;
 * without any, the section is not on the page. Never use a picture with his own amounts.
 */
const projects: { id: Id; src?: string; href?: string }[] = [{ id: "finance" }];

export function OwnProjects() {
  const { t } = useLanguage();
  const ready = projects.filter((project) => project.src);
  if (!ready.length) return null;
  return (
    <section className="flex flex-col gap-7 pt-16 md:gap-9 md:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-x-20 gap-y-4 px-2">
        <h2 className="brand-display text-[clamp(40px,5vw,64px)] leading-none">{t.own.heading}</h2>
        <p className="max-w-[460px] text-[17px] leading-relaxed text-muted-foreground">
          {t.own.intro}
        </p>
      </div>
      {ready.map(({ id, src }) => {
        const copy = t.own.items[id];
        return (
          <article key={id} className="own-project">
            <div className="flex flex-col gap-4">
              <p className="text-base text-muted-foreground">{copy.kind}</p>
              <h3 className="brand-display text-balance text-[clamp(32px,3.6vw,52px)] leading-[1.02]">
                {copy.title}
              </h3>
              <p className="max-w-[440px] text-xl leading-normal text-muted-foreground">
                {copy.text}
              </p>
            </div>
            <img src={src} alt={copy.title} width={1600} height={1200} loading="lazy" />
          </article>
        );
      })}
    </section>
  );
}
