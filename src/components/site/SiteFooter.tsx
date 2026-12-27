import { LocalLink } from "@/components/LocalLink";
import { useLanguage } from "@/i18n/LanguageContext";
import { landings } from "@/lib/landings";
import { services } from "@/lib/services";
import { Logo } from "./Logo";
import { focusRing } from "./styles";

/** Closes every page, so each service and topic is one click away from anywhere */
export function SiteFooter() {
  const { lang, t } = useLanguage();
  const link = `flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground ${focusRing}`;
  return (
    <footer className="mx-auto flex max-w-[1408px] flex-wrap justify-between gap-8 px-8 pb-10 pt-[72px] text-sm">
      <nav aria-label={t.footer.services} className="flex flex-col">
        <p className="pb-2.5 text-[13px] text-subtle">{t.footer.services}</p>
        {services.map((s) => (
          <LocalLink key={s.slug} to={`/services/${s.slug}`} className={link}>
            {s[lang].name}
          </LocalLink>
        ))}
      </nav>
      <nav aria-label={t.footer.topics} className="flex flex-col">
        <p className="pb-2.5 text-[13px] text-subtle">{t.footer.topics}</p>
        <LocalLink to="/for-agencies" className={link}>
          {t.footer.agencies}
        </LocalLink>
        {landings.map((l) => (
          <LocalLink key={l.id} to={l.en.path} className={link}>
            {l[lang].keyword.charAt(0).toUpperCase() + l[lang].keyword.slice(1)}
          </LocalLink>
        ))}
      </nav>
      <div className="flex flex-col justify-end gap-2.5 text-subtle">
        <Logo className="h-12 w-[70.4px]" />
        <p>
          © {new Date().getFullYear()} {t.footer.legal}
        </p>
      </div>
    </footer>
  );
}
