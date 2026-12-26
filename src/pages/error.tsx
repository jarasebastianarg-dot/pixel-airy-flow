import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import { LocalLink } from "@/components/LocalLink";
import { PageLayout } from "@/components/page/PageLayout";
import { Arrow } from "@/components/site/Arrow";
import { focusRing } from "@/components/site/styles";
import { dictionary } from "@/i18n/dictionary";
import { useLanguage } from "@/i18n/LanguageContext";
import { langFromPath, localizePath } from "@/i18n/locale";
import { reportLovableError } from "@/lib/lovable-error-reporting";

const card =
  "flex flex-col items-start gap-7 rounded-[36px] bg-card px-[clamp(24px,4.5vw,64px)] py-[clamp(32px,5vw,72px)]";
const title = "brand-display text-balance text-[clamp(42px,5.6vw,80px)] leading-[0.98]";

/** 404: an address that does not exist */
export function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <PageLayout backTo="/">
      <section className={card}>
        <h1 className={title}>{t.error.notFound}</h1>
        <p className="max-w-[560px] text-xl leading-normal text-muted-foreground">
          {t.error.notFoundBody}
        </p>
        <LocalLink to="/" className={`brand-cta ${focusRing}`}>
          {t.error.home}
          <Arrow />
        </LocalLink>
      </section>
    </PageLayout>
  );
}

/** A page that failed. It uses as little as possible, because the failure could be in any piece. */
export function ErrorPage({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const lang = langFromPath(router.latestLocation.pathname);
  const t = dictionary[lang].error;
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="brand-theme grid min-h-screen place-items-center bg-background p-6 text-foreground">
      <section className={card}>
        <h1 className={title}>{t.failed}</h1>
        <p className="max-w-[560px] text-xl leading-normal text-muted-foreground">{t.failedBody}</p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <button
            type="button"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
            className={`brand-cta ${focusRing}`}
          >
            {t.retry}
          </button>
          <a href={localizePath("/", lang)} className={`brand-link text-lg ${focusRing}`}>
            {t.home}
          </a>
        </div>
      </section>
    </main>
  );
}
