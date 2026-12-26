import type { Lang } from "@/i18n/dictionary";
import type { CaseStudy } from "@/lib/caseStudies";
import { caseStudySchema, jsonLd, pageMeta } from "@/lib/seo";

/**
 * Search titles, descriptions and Schema.org data for every case study, in both
 * languages. The /projects/* and /es/projects/* routes build their <head> from here.
 */
type MetaCopy = {
  title: string;
  description: string;
  socialTitle: string;
  socialDescription: string;
};

const caseMeta: Record<
  CaseStudy["slug"],
  { client: string; year: string; about: string[]; image?: string; en: MetaCopy; es: MetaCopy }
> = {
  "xtendo-global": {
    client: "Xtendo Global",
    year: "2026",
    about: [
      "Brand system",
      "Brand manual",
      "Sub-brand design",
      "Templates",
      "Webinar funnels",
      "HubSpot landing pages and email",
      "Lead generation",
    ],
    en: {
      title: "Xtendo Global: B2B Brand System & Webinars | Sebastián Jara",
      description:
        "I expanded the brand manual to 45 pages, built 15+ templates and cut webinar production from 3 or 4 days to 1, for a B2B company of 1,700+ people.",
      socialTitle: "Xtendo Global: B2B Brand System & Webinars",
      socialDescription:
        "I expanded the brand manual to 45 pages, built 15+ templates and cut webinar production from 3 or 4 days to 1, for a B2B company of 1,700+ people.",
    },
    es: {
      title: "Xtendo Global: sistema de marca B2B | Sebastián Jara",
      description:
        "Llevé el manual de marca a 45 páginas, armé más de 15 plantillas y pasé de 3 o 4 días a 1 por webinar, en una empresa de más de 1.700 personas.",
      socialTitle: "Xtendo Global: sistema de marca B2B",
      socialDescription:
        "Llevé el manual de marca a 45 páginas, armé más de 15 plantillas y pasé de 3 o 4 días a 1 por webinar, en una empresa de más de 1.700 personas.",
    },
  },
  "paw-royalty": {
    client: "Paw Royalty",
    year: "2025",
    about: [
      "Brand identity",
      "Shopify store development",
      "Subscription e-commerce",
      "B2B wholesale portal",
      "HubSpot email design",
    ],
    en: {
      title: "Paw Royalty: Brand Identity & Shopify Store | Sebastián Jara",
      description:
        "I built the brand identity and the Shopify store of a US pet supplement brand: subscriptions, a product quiz, a wholesale section and HubSpot emails.",
      socialTitle: "Paw Royalty: Brand Identity & Shopify Store",
      socialDescription:
        "I built the brand identity and the Shopify store of a US pet supplement brand: subscriptions, a product quiz, a wholesale section and HubSpot emails.",
    },
    es: {
      title: "Paw Royalty: marca y tienda en Shopify | Sebastián Jara",
      description:
        "Construí la identidad y la tienda Shopify de una marca de suplementos para mascotas de Estados Unidos: suscripción, quiz, sección mayorista y emails.",
      socialTitle: "Paw Royalty: marca y tienda en Shopify",
      socialDescription:
        "Construí la identidad y la tienda Shopify de una marca de suplementos para mascotas de Estados Unidos: suscripción, quiz, sección mayorista y emails.",
    },
  },
  folkways: {
    client: "Folkways",
    year: "2025",
    about: [
      "Shopify store redesign",
      "Shopify Liquid development",
      "E-commerce design",
      "HubSpot email design",
    ],
    en: {
      title: "Folkways: Wine Store Rebuilt on Shopify | Sebastián Jara",
      description:
        "I rebuilt a Shopify wine store with 2,000+ products: native Liquid sections instead of apps, product pages with grape and region, and HubSpot emails.",
      socialTitle: "Folkways: Wine Store Rebuilt on Shopify",
      socialDescription:
        "I rebuilt a Shopify wine store with 2,000+ products: native Liquid sections instead of apps, product pages with grape and region, and HubSpot emails.",
    },
    es: {
      title: "Folkways: rediseño de tienda Shopify | Sebastián Jara",
      description:
        "Rehíce la tienda Shopify de una vinoteca con más de 2.000 productos: secciones propias en vez de apps, fichas con uva y región, y emails en HubSpot.",
      socialTitle: "Folkways: rediseño de tienda Shopify",
      socialDescription:
        "Rehíce la tienda Shopify de una vinoteca con más de 2.000 productos: secciones propias en vez de apps, fichas con uva y región, y emails en HubSpot.",
    },
  },
  "b-way": {
    client: "B-WAY",
    year: "2023-2025",
    about: [
      "Packaging design",
      "Brand management",
      "E-commerce",
      "Event and stand design",
      "Marketing team leadership",
    ],
    en: {
      title: "B-WAY: Packaging, Stores & Brand Management | Sebastián Jara",
      description:
        "I designed the packaging for every B-WAY line with the factory in China, built its online stores in Argentina, Brazil and the US, and led a team of 5.",
      socialTitle: "B-WAY: Packaging, Stores & Brand Management",
      socialDescription:
        "I designed the packaging for every B-WAY line with the factory in China, built its online stores in Argentina, Brazil and the US, and led a team of 5.",
    },
    es: {
      title: "B-WAY: packaging y tiendas online | Sebastián Jara",
      description:
        "Diseñé el packaging de cada línea de B-WAY con la fábrica en China, armé sus tiendas online en Argentina, Brasil y Estados Unidos, y lideré un equipo de 5.",
      socialTitle: "B-WAY: packaging y tiendas online",
      socialDescription:
        "Diseñé el packaging de cada línea de B-WAY con la fábrica en China, armé sus tiendas online en Argentina, Brasil y Estados Unidos, y lideré un equipo de 5.",
    },
  },
  build: {
    client: "Build",
    year: "2026",
    about: ["Brand identity", "Visual identity", "Logo design", "Sales presentation"],
    en: {
      title: "Build: Brand Identity for a Stand Builder | Sebastián Jara",
      description:
        "I redesigned the logo, visual identity, sales deck and brand video of Build, an Argentine company that designs and builds trade show stands.",
      socialTitle: "Build: Brand Identity for a Stand Builder",
      socialDescription:
        "I redesigned the logo, visual identity, sales deck and brand video of Build, an Argentine company that designs and builds trade show stands.",
    },
    es: {
      title: "Build: identidad de una empresa de stands | Sebastián Jara",
      description:
        "Rediseñé el logo, la identidad visual, la presentación comercial y el video de marca de Build, una empresa argentina que diseña y construye stands.",
      socialTitle: "Build: identidad de una empresa de stands",
      socialDescription:
        "Rediseñé el logo, la identidad visual, la presentación comercial y el video de marca de Build, una empresa argentina que diseña y construye stands.",
    },
  },
  "elevate-local": {
    client: "Elevate Local",
    year: "2025",
    about: [
      "Brand identity",
      "Visual identity",
      "Logo system",
      "Brand guidelines",
      "Logo animation",
    ],
    en: {
      title: "Elevate Local: Brand Identity for an Agency | Sebastián Jara",
      description:
        "I designed the logo in four versions, the colors, the typeface, a usage guide and an animated video for a new marketing agency in Europe, fully remote.",
      socialTitle: "Elevate Local: Brand Identity for an Agency",
      socialDescription:
        "I designed the logo in four versions, the colors, the typeface, a usage guide and an animated video for a new marketing agency in Europe, fully remote.",
    },
    es: {
      title: "Elevate Local: marca para una agencia | Sebastián Jara",
      description:
        "Diseñé el logo en cuatro versiones, los colores, la tipografía, la guía de uso y el video de una agencia de marketing nueva en Europa, todo a distancia.",
      socialTitle: "Elevate Local: marca para una agencia",
      socialDescription:
        "Diseñé el logo en cuatro versiones, los colores, la tipografía, la guía de uso y el video de una agencia de marketing nueva en Europa, todo a distancia.",
    },
  },
};

/** <head> for a case study page in one language */
export function caseHead(slug: CaseStudy["slug"], lang: Lang) {
  const m = caseMeta[slug];
  const copy = m[lang];
  const path = `/projects/${slug}`;
  const image = m.image ?? `/og/${slug}.jpg`;
  return {
    ...pageMeta({
      title: copy.title,
      description: copy.description,
      path,
      lang,
      type: "article",
      image,
      imageAlt:
        lang === "es"
          ? `Caso ${m.client} por Sebastián Jara`
          : `${m.client} case study by Sebastián Jara`,
      socialTitle: copy.socialTitle,
      socialDescription: copy.socialDescription,
    }),
    scripts: [
      jsonLd(
        caseStudySchema({
          path,
          lang,
          name: copy.socialTitle,
          description: copy.description,
          image,
          client: m.client,
          year: m.year,
          about: m.about,
        }),
      ),
    ],
  };
}
