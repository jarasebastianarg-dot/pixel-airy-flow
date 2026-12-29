import type { ReactNode } from "react";
import { SectionLink } from "@/components/site/SectionLink";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { StickyCta } from "@/components/site/StickyCta";
import { focusRing } from "@/components/site/styles";
import { useLanguage } from "@/i18n/LanguageContext";

/** Menu, content, way back and footer of every page except the home */
export function PageLayout({ backTo, children }: { backTo: string; children: ReactNode }) {
  const { t } = useLanguage();
  return (
    <div
      id="top"
      className="brand-theme min-h-screen w-full overflow-x-clip bg-background text-foreground"
    >
      <SiteHeader />
      <main className="mx-auto flex max-w-[1408px] flex-col gap-6 px-6 pt-6">
        {children}
        <p className="flex px-2 pt-8 text-sm">
          <SectionLink
            to={backTo}
            className={`brand-link flex min-h-11 items-center text-muted-foreground hover:text-foreground ${focusRing}`}
          >
            ←&nbsp;{t.back}
          </SectionLink>
        </p>
      </main>
      <SiteFooter />
      <StickyCta />
    </div>
  );
}
