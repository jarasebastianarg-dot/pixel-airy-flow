import { bWay } from "@/content/cases/b-way";
import { build } from "@/content/cases/build";
import { elevateLocal } from "@/content/cases/elevate-local";
import { folkways } from "@/content/cases/folkways";
import { pawRoyalty } from "@/content/cases/paw-royalty";
import type { CaseContent } from "@/content/cases/types";
import { xtendoGlobal } from "@/content/cases/xtendo-global";
import { localize } from "@/i18n/text";
import { caseStudies, type CaseStudy } from "@/lib/caseStudies";
import { absoluteUrl } from "@/lib/seo";

const contents: Record<CaseStudy["slug"], CaseContent> = {
  "xtendo-global": xtendoGlobal,
  build,
  "paw-royalty": pawRoyalty,
  folkways,
  "b-way": bWay,
  "elevate-local": elevateLocal,
};

/** The case studies as the pages tell them, so both always say the same */
export const projects = caseStudies.map((study) => {
  const c = localize(contents[study.slug], "en");
  return {
    slug: study.slug,
    client: study.client,
    year: study.year,
    role: c.role,
    scope: c.scope,
    about: c.intro,
    startingPoint: c.summary.start,
    contribution: c.summary.contribution,
    result: `${c.summary.result}. ${c.summary.detail}`,
    url: absoluteUrl(study.href),
  };
});
