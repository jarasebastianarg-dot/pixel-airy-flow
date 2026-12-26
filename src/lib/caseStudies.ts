/**
 * Single source of truth for the case studies: order, title, cover image and route.
 * The home grid, the service pages and the "Next case" card read from here,
 * so they stay the same everywhere.
 */
export type CaseStudy = {
  slug: "xtendo-global" | "paw-royalty" | "folkways" | "b-way" | "elevate-local" | "build";
  client: string;
  /** H1 of the case page, also used where other pages link to it */
  title: { en: string; es: string };
  href:
    | "/projects/xtendo-global"
    | "/projects/paw-royalty"
    | "/projects/folkways"
    | "/projects/b-way"
    | "/projects/elevate-local"
    | "/projects/build";
  cover: string;
  year: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "xtendo-global",
    client: "Xtendo Global",
    title: {
      en: "I built the brand manual, templates and webinars for a company of 1,700+ people",
      es: "Armé el manual, las plantillas y los webinars de una empresa de más de 1.700 personas",
    },
    href: "/projects/xtendo-global",
    cover: "/work/xtendo/xtendo-cover-grid.webp",
    year: "2026",
  },
  {
    slug: "build",
    client: "Build",
    title: {
      en: "I redesigned the brand of Build, a company that designs and builds trade show stands",
      es: "Rediseñé la marca de Build, una empresa que diseña y construye stands",
    },
    href: "/projects/build",
    cover: "/work/build/identity-1.webp",
    year: "2026",
  },
  {
    slug: "paw-royalty",
    client: "Paw Royalty",
    title: {
      en: "I built Paw Royalty’s brand identity and online store around its logo",
      es: "Armé la identidad y la tienda online de Paw Royalty a partir de su logo",
    },
    href: "/projects/paw-royalty",
    cover: "/media/paw-royalty/thumbnail.webp",
    year: "2025",
  },
  {
    slug: "folkways",
    client: "Folkways",
    title: {
      en: "I rebuilt Folkways’ online wine store on Shopify, with 2,000+ products",
      es: "Rehíce en Shopify la tienda de vinos de Folkways, con más de 2.000 productos",
    },
    href: "/projects/folkways",
    cover: "/media/folkways/thumbnail.webp",
    year: "2025",
  },
  {
    slug: "b-way",
    client: "B-WAY",
    title: {
      en: "I designed B-WAY’s packaging, built its online stores and went on to lead the team",
      es: "Diseñé el packaging de B-WAY, armé sus tiendas online y después lideré el equipo",
    },
    href: "/projects/b-way",
    cover: "/media/bway/bway-brand-thumb.webp",
    year: "2023–2025",
  },
  {
    slug: "elevate-local",
    client: "Elevate Local",
    title: {
      en: "I designed the brand for Elevate Local, a marketing agency for medical clinics",
      es: "Diseñé la marca de Elevate Local, una agencia de marketing para clínicas",
    },
    href: "/projects/elevate-local",
    cover: "/work/elevate/elevate-logo-reveal-poster.webp",
    year: "2025",
  },
];

export const getCase = (slug: CaseStudy["slug"]) => caseStudies.find((c) => c.slug === slug)!;

export function nextCase(slug: CaseStudy["slug"]): CaseStudy {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}
