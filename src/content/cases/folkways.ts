import type { StandardCase } from "./types";

export const folkways: StandardCase = {
  eyebrow: {
    en: "Folkways, Shopify migration and e-commerce",
    es: "Folkways, migración a Shopify y e-commerce",
  },
  intro: {
    en: "Folkways is a wine store with an established brand. I kept its style and worked on how the store runs.",
    es: "Folkways es una tienda de vinos con una marca ya armada. No le cambié el estilo. Trabajé en cómo funcionaba la tienda.",
  },
  role: { en: "UI design and Shopify development", es: "Diseño UI y desarrollo en Shopify" },
  scope: {
    en: "Store migration, native Liquid sections, product pages, HubSpot email flows",
    es: "Migración de la tienda, secciones nativas en Liquid, páginas de producto, flows de email en HubSpot",
  },
  coverAlt: { en: "The Folkways store on a laptop", es: "La tienda de Folkways en una notebook" },
  summary: {
    start: {
      en: "2,000+ products and several apps for basic features",
      es: "Más de 2.000 productos y varias apps para las funciones básicas",
    },
    contribution: {
      en: "Shopify store, product page and emails",
      es: "Tienda en Shopify, página de producto y emails",
    },
    result: {
      en: "I left them a store with fewer apps, where each wine shows its grape, country and region",
      es: "Les dejé una tienda con menos apps, donde cada vino muestra su uva, país y región",
    },
    detail: {
      en: "I replaced the cart, upsell and pop-up apps with sections the team can edit in Shopify.",
      es: "Reemplacé las apps del carrito, el upsell y los pop-ups por secciones que el equipo edita desde Shopify.",
    },
  },
  decisions: [
    {
      title: { en: "Leave the look of the brand alone", es: "No tocar el estilo de la marca" },
      why: {
        en: "Folkways already had a solid identity. What needed work was how the store ran.",
        es: "Folkways ya tenía una identidad armada. Lo que había que mejorar era cómo funcionaba la tienda.",
      },
    },
    {
      title: {
        en: "Build sections instead of adding apps",
        es: "Programar secciones en vez de sumar apps",
      },
      why: {
        en: "The team edits them in Shopify, and the pages load less outside code.",
        es: "El equipo las edita desde Shopify y las páginas cargan menos código externo.",
      },
    },
    {
      title: {
        en: "Enter each wine’s details only once",
        es: "Cargar los datos de cada vino una sola vez",
      },
      why: {
        en: "With 2,000+ products, nobody can lay out page by page. Grape, country and region show up on their own.",
        es: "Con más de 2.000 productos no se puede armar página por página. Uva, país y región aparecen solos.",
      },
    },
  ],
  changes: {
    title: { en: "What changed at Folkways", es: "Qué cambió en Folkways" },
    rows: [
      {
        label: { en: "Store", es: "Tienda" },
        before: {
          en: "The cart, upsell and pop-ups relied on apps",
          es: "El carrito, el upsell y los pop-ups dependían de apps",
        },
        now: {
          en: "They’re part of the store, and the team edits them in Shopify",
          es: "Son parte de la tienda y el equipo los edita desde Shopify",
        },
      },
      {
        label: { en: "Product page", es: "Página de producto" },
        before: { en: "2,000+ products to describe", es: "Más de 2.000 productos por describir" },
        now: {
          en: "Grape, country and region for each wine, and the option to subscribe",
          es: "Uva, país y región de cada vino, y la opción de suscribirse",
        },
      },
      {
        label: "Emails",
        before: {
          en: "Scattered tools and outdated processes",
          es: "Herramientas repartidas y procesos desactualizados",
        },
        now: {
          en: "Automated emails in HubSpot, with cashback and a wine club",
          es: "Emails automáticos en HubSpot, con cashback y club de vinos",
        },
      },
    ],
  },
  chapters: [
    {
      title: {
        en: "I replaced apps with sections built into the store",
        es: "Reemplacé apps por secciones de la propia tienda",
      },
      text: [
        {
          en: "The cart, upsell and pop-ups relied on separate apps. I coded them in Liquid, with help from AI, as part of the store. They can be edited in Shopify like any other section, and the pages load less outside code.",
          es: "El carrito, el upsell y los pop-ups dependían de apps separadas. Los programé en Liquid, con ayuda de IA, como parte de la tienda. Ahora se editan desde Shopify como cualquier otra sección, y las páginas cargan menos código externo.",
        },
      ],
      layout: "one",
      figures: [
        {
          kind: "screenshot",
          src: "/work/folkways/home.webp",
          width: 1130,
          height: 7402,
          caption: {
            en: "The homepage, with the categories, staff picks and the wine club offer.",
            es: "La home, con las categorías, los vinos recomendados por el equipo y la oferta del club de vinos.",
          },
          ratio: "16/10",
          label: "Folkways · Home",
        },
      ],
    },
    {
      title: {
        en: "I redesigned the product page to show the details of each wine",
        es: "Rediseñé la página de producto para mostrar los datos de cada vino",
      },
      text: [
        {
          en: "You can see where each wine comes from and which grape it’s made from. The details are entered once in Shopify and show up on the page automatically. The subscription sits next to the one-time purchase.",
          es: "Ahora se ve de dónde viene cada vino y con qué uva está hecho. Los datos se cargan una vez en Shopify y aparecen solos en la página. La suscripción quedó al lado de la compra única.",
        },
      ],
      layout: "three",
      special: true,
    },
    {
      title: {
        en: "I rebuilt the automated emails in HubSpot",
        es: "Rearmé los emails automáticos en HubSpot",
      },
      text: [
        {
          en: "There’s a cashback email to bring customers back for another order, plus campaigns for the wine club and the holidays. I designed them to match the store.",
          es: "Hay un email de cashback para que quien ya compró vuelva a comprar, y campañas para el club de vinos y las fiestas. Los diseñé con el mismo estilo de la tienda.",
        },
      ],
      layout: "three",
      figures: [
        {
          kind: "screenshot",
          src: "/work/folkways/email-cashback.webp",
          width: 1200,
          height: 5884,
          caption: {
            en: "Cashback reminder. It shows the balance, three ways to spend it and one button, with the store's photos and type.",
            es: "Recordatorio de cashback. Muestra el saldo, tres formas de usarlo y un solo botón, con las fotos y la tipografía de la tienda.",
          },
          ratio: "9/16",
          label: "Email · Cashback",
        },
        {
          kind: "screenshot",
          src: "/work/folkways/email-wine-club.webp",
          width: 1200,
          height: 4546,
          caption: {
            en: "Wine club campaign with the 10% discount and the two plans side by side.",
            es: "Campaña del club de vinos con el 10% de descuento y los dos planes uno al lado del otro.",
          },
          ratio: "9/16",
          label: "Email · Wine Club",
        },
        {
          kind: "screenshot",
          src: "/work/folkways/email-holiday.webp",
          width: 1200,
          height: 5478,
          caption: {
            en: "Holiday campaign with the gift boxes, the gift certificate and the shipping cut-off dates.",
            es: "Campaña de fiestas con las cajas de regalo, el gift certificate y las fechas límite de envío.",
          },
          ratio: "9/16",
          label: "Email · Holiday",
        },
      ],
    },
  ],
};

/** Three real wines of the catalog, each with its own data */
export const wines = {
  title: { en: "Each wine shows its own details", es: "Cada vino muestra sus propios datos" },
  text: {
    en: "The page design is the same for all of them.",
    es: "El diseño de la página es el mismo para todos.",
  },
  note: {
    en: "Real wines from the Folkways catalog.",
    es: "Vinos reales del catálogo de Folkways.",
  },
  list: [
    {
      name: "Akutain Rioja Cosecha",
      src: "/work/folkways/wine-akutain-rioja.webp",
      alt: { en: "Bottle of Akutain Rioja Cosecha", es: "Botella de Akutain Rioja Cosecha" },
      data: [
        { label: { en: "Country", es: "País" }, value: { en: "Spain", es: "España" } },
        { label: { en: "Grape", es: "Uva" }, value: "Garnacha, Tempranillo" },
        { label: { en: "Region", es: "Región" }, value: "Rioja" },
      ],
    },
    {
      name: "Agricola Kalma Via del Mare",
      src: "/work/folkways/wine-kalma-via-del-mare.webp",
      alt: {
        en: "Bottle of Agricola Kalma Via del Mare",
        es: "Botella de Agricola Kalma Via del Mare",
      },
      data: [
        { label: { en: "Country", es: "País" }, value: { en: "Italy", es: "Italia" } },
        { label: { en: "Grape", es: "Uva" }, value: "Grillo" },
        { label: { en: "Region", es: "Región" }, value: { en: "Sicily", es: "Sicilia" } },
      ],
    },
    {
      name: "Arnot-Roberts Fellom Ranch",
      src: "/work/folkways/wine-arnot-roberts-fellom.webp",
      alt: {
        en: "Bottle of Arnot-Roberts Fellom Ranch",
        es: "Botella de Arnot-Roberts Fellom Ranch",
      },
      data: [
        {
          label: { en: "Country", es: "País" },
          value: { en: "United States", es: "Estados Unidos" },
        },
        { label: { en: "Grape", es: "Uva" }, value: "Cabernet Sauvignon" },
        { label: { en: "Region", es: "Región" }, value: "California" },
      ],
    },
  ],
};
