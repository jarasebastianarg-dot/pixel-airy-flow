import type { Text } from "@/i18n/text";

/** The pictures at the top of the service, topic and agency pages (public/work/pages) and what they show */
export const pictures = {
  logos: {
    en: "Logos designed by Sebastián Jara: Build, Elevate Local and Talent Solutions",
    es: "Logos diseñados por Sebastián Jara: Build, Elevate Local y Talent Solutions",
  },
  shopify: {
    en: "Online stores for Paw Royalty, Folkways and B-WAY",
    es: "Tiendas online de Paw Royalty, Folkways y B-WAY",
  },
  campaigns: {
    en: "A webinar landing page for Xtendo Global, and emails for Folkways and Paw Royalty",
    es: "Landing de un webinar de Xtendo Global, y emails de Folkways y Paw Royalty",
  },
  ai: {
    en: "Landing page, deck, email, posts and case study of Xtendo Global, all with the same brand",
    es: "Landing, presentación, email, posteos y caso de éxito de Xtendo Global, con la misma marca",
  },
  packaging: {
    en: "Accessories boxes for the B-WAY B10K clipper",
    es: "Cajas de accesorios de la máquina B10K de B-WAY",
  },
  b2b: {
    en: "Xtendo Global templates: case studies, sales deck, job opening and LinkedIn carousel",
    es: "Plantillas de Xtendo Global: casos de éxito, presentación, búsqueda laboral y carrusel de LinkedIn",
  },
  manual: {
    en: "Pages of the Xtendo Global brand manual: color, photography, logo and templates",
    es: "Páginas del manual de marca de Xtendo Global: color, fotografía, logo y plantillas",
  },
  wholesale: {
    en: "Paw Royalty’s wholesale section, with prices by quantity and an order list",
    es: "Sección mayorista de Paw Royalty, con precios por cantidad y lista de pedido",
  },
  redesign: {
    en: "The homepage and a product page of the Folkways wine store",
    es: "La home y una página de producto de la tienda de vinos Folkways",
  },
  agencies: {
    en: "Work by Sebastián Jara: Build and Elevate Local logos, B-WAY packaging, Paw Royalty store and Folkways email",
    es: "Trabajos de Sebastián Jara: logos de Build y Elevate Local, packaging de B-WAY, tienda de Paw Royalty y email de Folkways",
  },
} satisfies Record<string, Text>;

export type Picture = keyof typeof pictures;
