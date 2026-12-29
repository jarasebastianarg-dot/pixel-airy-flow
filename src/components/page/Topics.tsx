import { LocalLink } from "@/components/LocalLink";
import { Arrow } from "@/components/site/Arrow";
import { focusRing } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";
import { landings } from "@/lib/landings";
import type { Service } from "@/lib/services";

/** The topic pages of one service, with the question each one answers */
export function Topics({ service, except }: { service: Service["slug"]; except?: string }) {
  const { lang, t } = useLanguage();
  const topics = landings.filter((l) => l.service === service && l.id !== except);
  if (!topics.length) return null;
  return (
    <nav aria-label={t.service.topics} className="flex flex-col gap-5 px-2 pb-6 pt-8">
      <h2 className="text-base text-muted-foreground">{t.service.topics}</h2>
      <ul className="border-t border-border">
        {topics.map((l) => (
          <li key={l.id} className="border-b border-border">
            <LocalLink
              to={l.en.path}
              className={`block text-balance py-5 text-[clamp(20px,2vw,26px)] font-medium leading-snug tracking-[-0.025em] transition-colors hover:text-accent-1 ${focusRing}`}
            >
              {l[lang].headline}
              <Arrow />
            </LocalLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
