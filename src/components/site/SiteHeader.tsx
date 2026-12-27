import { useEffect, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useTheme } from "@/lib/theme";
import { change } from "@/motion/change";
import { connectMotion } from "@/motion/connect";
import { Logo } from "./Logo";
import { SectionLink } from "./SectionLink";

/** Menu of the new design: logo, sections, light or dark, language and contact */
export function SiteHeader() {
  const { lang, setLang, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // The menu is on every page and is ready at the same time as the rest of it
  const router = useRouter();
  useEffect(() => connectMotion(router), [router]);

  const links = [
    { to: "/#works", label: t.nav.work },
    { to: "/#services", label: t.nav.services },
    { to: "/about", label: t.nav.about },
  ];

  const themeSwitch = (
    <Switch
      name="theme"
      label={t.nav.themeLabel}
      value={theme}
      onChange={(next) => void change("theme", () => setTheme(next))}
      options={[
        { value: "light", label: t.nav.light },
        { value: "dark", label: t.nav.dark },
      ]}
    />
  );

  return (
    <header
      className="sticky top-0 z-40 border-b border-border bg-background"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <div className="mx-auto flex max-w-[1408px] items-center justify-between gap-2.5 px-4 py-2.5 md:gap-4 md:px-8">
        <SectionLink
          to="/#top"
          onClick={close}
          className="logo-link flex min-h-11 items-center gap-3.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <Logo className="h-[30px] w-11 md:h-10 md:w-[58.8px]" />
          <span className="whitespace-nowrap text-[15px] font-medium tracking-[-0.02em] max-[359px]:sr-only md:text-[17px]">
            Sebastián Jara
          </span>
        </SectionLink>

        <nav aria-label={t.nav.main} className="hidden gap-7 text-[15px] lg:flex">
          {[...links, { to: "/#contact", label: t.nav.contact }].map((l) => (
            <SectionLink
              key={l.to}
              to={l.to}
              data-cta="menu"
              className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </SectionLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden md:block">{themeSwitch}</div>
          <Switch
            name="lang"
            label={t.nav.langLabel}
            value={lang}
            onChange={setLang}
            options={[
              { value: "es", label: "ES" },
              { value: "en", label: "EN" },
            ]}
          />
          <SectionLink
            to="/#contact"
            data-cta="header"
            className="header-cta hidden items-center gap-2.5 whitespace-nowrap rounded-full bg-foreground py-1.5 pl-4 pr-1.5 text-[15px] font-medium leading-none text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:flex"
          >
            {t.nav.cta}
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-ink">
              <ArrowUpRight aria-hidden className="h-4 w-4" />
            </span>
          </SectionLink>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-input focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:hidden"
          >
            {open ? (
              <X aria-hidden className="h-5 w-5" />
            ) : (
              <Menu aria-hidden className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="site-menu"
          aria-label={t.nav.main}
          className="absolute inset-x-0 top-full flex flex-col border-b border-border bg-background px-6 pb-7 pt-2 lg:hidden"
        >
          {links.map((l) => (
            <SectionLink
              key={l.to}
              to={l.to}
              onClick={close}
              className="flex min-h-[60px] items-center border-b border-border text-[28px] font-medium tracking-[-0.03em]"
            >
              {l.label}
            </SectionLink>
          ))}
          <SectionLink
            to="/#contact"
            data-cta="mobile_menu"
            onClick={close}
            className="brand-cta mt-5"
          >
            {t.cta}
            <ArrowRight aria-hidden className="h-5 w-5" />
          </SectionLink>
          <div className="mt-5 self-start md:hidden">{themeSwitch}</div>
        </nav>
      ) : null}
    </header>
  );
}

/** Two options in one pill (light or dark, ES or EN) */
function Switch<T extends string>({
  name,
  label,
  value,
  onChange,
  options,
}: {
  name: string;
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div
      role="group"
      data-switch={name}
      aria-label={label}
      className="flex gap-0.5 rounded-full border border-input p-0.5"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`min-h-11 min-w-11 cursor-pointer rounded-full px-2.5 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
            value === o.value
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
