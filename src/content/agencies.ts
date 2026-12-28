import type { CaseStudy } from "@/lib/caseStudies";
import type { Service } from "@/lib/services";

/** The page for studios and agencies that need a designer for part of a project or for all of it */
export const agencies = {
  title: {
    en: "Freelance Designer for Agencies & Studios | Sebastián Jara",
    es: "Diseñador freelance para agencias | Sebastián Jara",
  },
  description: {
    en: "Brand identity, packaging, Shopify stores, and HubSpot landing pages and emails for agencies that need an extra designer. Fixed price per project, in English.",
    es: "Identidad, packaging, tiendas Shopify, landings y emails en HubSpot para agencias y estudios que necesitan sumar un diseñador. Precio cerrado por proyecto.",
  },
  name: { en: "For studios and agencies", es: "Para estudios y agencias" },
  headline: {
    en: "Take on the project. I’ll design it, and build the website too.",
    es: "Tomá el proyecto. Yo lo diseño y también armo la web.",
  },
  intro: {
    en: "I join studios and agencies on complete projects, or on the part their team can’t get to: identity, packaging, Shopify stores, landing pages and emails in HubSpot.",
    es: "Me sumo a estudios y agencias en proyectos completos, o en la parte que su equipo no llega a hacer: identidad, packaging, tiendas Shopify, landings y emails en HubSpot.",
  },
  when: {
    title: { en: "When it makes sense", es: "Cuándo te conviene" },
    list: [
      {
        title: { en: "You have more work than hands", es: "Tenés más trabajo que manos" },
        text: {
          en: "I take a project with its own scope and delivery date, and your team stays on the rest.",
          es: "Tomo un proyecto con su alcance y su fecha de entrega, y tu equipo sigue con lo demás.",
        },
      },
      {
        title: {
          en: "You sold something you don’t do in-house",
          es: "Vendiste algo que no hacen adentro",
        },
        text: {
          en: "A Shopify store, packaging with its factory proofs, or a landing page built in HubSpot.",
          es: "Una tienda Shopify, un packaging con sus pruebas de fábrica o una landing armada en HubSpot.",
        },
      },
      {
        title: {
          en: "You want fewer people on the project",
          es: "Querés menos gente en el proyecto",
        },
        text: {
          en: "I design the brand and build the store myself, so nothing gets lost between one and the other.",
          es: "Diseño la marca y armo la tienda yo, así no se pierde nada entre una cosa y la otra.",
        },
      },
    ],
  },
  how: {
    title: { en: "How we’d work", es: "Cómo trabajaríamos" },
    list: [
      {
        en: "Under your brand or with mine. We agree beforehand who talks to the client and whether I can show the work.",
        es: "Con tu marca o con la mía. Antes de empezar acordamos quién habla con el cliente y si puedo mostrar el trabajo.",
      },
      {
        en: "A fixed price per project, in writing, with a signed contract. 50% to start and 50% on delivery.",
        es: "Precio cerrado por proyecto, por escrito y con contrato firmado. 50% para empezar y 50% al entregar.",
      },
      {
        en: "Agreed dates, deliverables and revision rounds, so you can promise a date to your client.",
        es: "Fechas, entregables y rondas de cambios pactados, para que le puedas dar una fecha a tu cliente.",
      },
      {
        en: "English (C1) or Spanish, from Buenos Aires (GMT-3).",
        es: "En español o en inglés (C1), desde Buenos Aires (GMT-3).",
      },
      {
        en: "I know the other side of the table: at Xtendo I lead the new website with the agency that is building it.",
        es: "Conozco el otro lado: en Xtendo lidero la web nueva junto con la agencia que la desarrolla.",
      },
    ],
  },
  prices: {
    title: { en: "What I can take on", es: "Qué puedo tomar" },
    note: {
      en: "The same starting prices as for any client. The final number depends on the project, and you get it in writing before we start.",
      es: "Los mismos precios de partida que para cualquier cliente. El número final depende del proyecto, y te lo paso por escrito antes de empezar.",
    },
  },
  featured: {
    title: {
      en: "Paw Royalty’s brand and store, done by one person",
      es: "La marca y la tienda de Paw Royalty, hechas por una sola persona",
    },
    start: {
      en: "They had a logo, colors and type, and no store.",
      es: "Tenían logo, colores y tipografía, pero no una tienda.",
    },
    contribution: {
      en: "The rest of the identity, the Shopify store, the wholesale section and the emails.",
      es: "El resto de la identidad, la tienda en Shopify, la sección mayorista y los emails.",
    },
    result: {
      en: "They sell to pet owners and to retailers from the same store.",
      es: "Venden a dueños de mascotas y a comercios desde la misma tienda.",
    },
  },
  faq: [
    {
      q: { en: "Can you work white-label?", es: "¿Trabajás con marca blanca?" },
      a: {
        en: "Yes. I can work as part of your team without appearing in front of the client. We put it in the contract, along with whether I can show the project in my portfolio.",
        es: "Sí. Puedo trabajar como parte de tu equipo sin aparecer ante el cliente. Lo dejamos en el contrato, junto con si puedo mostrar el proyecto en mi portfolio.",
      },
    },
    {
      q: { en: "Are you available full time?", es: "¿Tenés disponibilidad completa?" },
      a: {
        en: "No. I lead brand and design at Xtendo Global and take freelance projects alongside it. That is why I agree on deliverables and dates instead of fixed hours.",
        es: "No. Lidero marca y diseño en Xtendo Global y tomo proyectos freelance aparte. Por eso pacto entregables y fechas, y no horas fijas.",
      },
    },
    {
      q: {
        en: "Can you take only one part of the project?",
        es: "¿Podés tomar solo una parte del proyecto?",
      },
      a: {
        en: "Yes. For example, building the Shopify store from an identity your studio designed, or designing the packaging for a brand that already exists.",
        es: "Sí. Por ejemplo, armar la tienda Shopify a partir de una identidad que diseñó tu estudio, o el packaging de una marca que ya existe.",
      },
    },
    {
      q: { en: "Have you worked with agencies before?", es: "¿Ya trabajaste con agencias?" },
      a: {
        en: "Yes. I designed the identity of Elevate Local, a marketing agency for clinics in Europe. At Xtendo I expanded a manual that started at an agency, and I lead the new website with the agency that is building it.",
        es: "Sí. Diseñé la identidad de Elevate Local, una agencia de marketing para clínicas en Europa. En Xtendo amplié un manual que había empezado una agencia, y lidero la web nueva junto con la agencia que la desarrolla.",
      },
    },
  ],
};

export const agencyServices: Service["slug"][] = [
  "brand-identity",
  "packaging-design",
  "shopify-stores",
  "landing-pages-email",
];
export const agencyCases: CaseStudy["slug"][] = ["folkways", "b-way"];
