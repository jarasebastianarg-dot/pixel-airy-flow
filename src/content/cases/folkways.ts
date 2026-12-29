import type { StandardCase } from "./types";

export const folkways: StandardCase = {
  eyebrow: {
    en: "Folkways, Shopify migration and e-commerce",
    es: "Folkways, migración a Shopify y e-commerce",
  },
  intro: {
    en: "Folkways sells wine. It already had an established brand and more than 2,000 products. The hard part was the store itself: the cart, upsell and pop-ups ran on separate apps, and every wine still needed describing. I left the look of the brand alone and rebuilt how the store works.",
    es: "Folkways vende vinos. Ya tenía una marca armada y más de 2.000 productos. Lo difícil era la tienda: el carrito, el upsell y los pop-ups dependían de apps separadas, y había que describir cada vino. No le toqué el estilo a la marca. Rehíce cómo funciona la tienda.",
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
          en: "I coded the cart, the upsell and the pop-ups in Liquid, with help from AI. They used to be separate apps, and now they are part of the store.",
          es: "Programé en Liquid, con ayuda de IA, el carrito, el upsell y los pop-ups. Antes eran apps separadas y ahora son parte de la tienda.",
        },
      ],
      decision: {
        title: {
          en: "Build sections instead of adding apps",
          es: "Programar secciones en vez de sumar apps",
        },
        why: {
          en: "The team edits them in Shopify like any other part of the page, and the pages load less outside code.",
          es: "El equipo las edita desde Shopify como cualquier otra parte de la página, y las páginas cargan menos código externo.",
        },
      },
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
          en: "Someone picking a wine wants to know where it comes from and which grape it’s made from. Now they see it without leaving the page. And if they liked it, they can subscribe right there and save up to 15%.",
          es: "Quien elige un vino quiere saber de dónde viene y con qué uva está hecho. Ahora lo ve sin salir de la página. Y si le gusta, ahí mismo se suscribe y ahorra hasta 15%.",
        },
      ],
      decision: {
        title: {
          en: "Enter each wine’s details only once",
          es: "Cargar los datos de cada vino una sola vez",
        },
        why: {
          en: "With 2,000+ products, nobody can lay out page by page. The team enters grape, country and region in Shopify, and every page shows them on its own.",
          es: "Con más de 2.000 productos no se puede armar página por página. El equipo carga uva, país y región en Shopify, y cada página los muestra sola.",
        },
      },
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
          en: "Each email has one job: bring customers back, get them into the wine club or help them send a gift on time. I designed them to match the store, with one clear next step in each.",
          es: "Cada email tiene un objetivo: que el cliente vuelva a comprar, que se sume al club de vinos o que llegue a tiempo con un regalo. Los diseñé con el estilo de la tienda y con un paso claro para seguir en cada uno.",
        },
      ],
      decision: {
        title: {
          en: "Offer credit instead of one more discount",
          es: "Dar plata a favor en vez de otro descuento",
        },
        why: {
          en: "People let a discount go by. Credit already feels like theirs, so leaving it there feels like losing money.",
          es: "Un descuento se puede dejar pasar. La plata a favor ya se siente propia, y no usarla es como perderla.",
        },
      },
      closeUp: {
        title: {
          en: "How the cashback email is planned",
          es: "Cómo está pensado el email de cashback",
        },
        width: 1200,
        height: 665,
        parts: [
          {
            src: "/work/folkways/email-part-title.webp",
            alt: {
              en: "Email title: Your next bottle has $22.30 waiting",
              es: "Título del email: Your next bottle has $22.30 waiting",
            },
            title: { en: "The balance goes in the title", es: "El saldo va en el título" },
            text: {
              en: "The first thing they read is how much they have to spend.",
              es: "Lo primero que se lee es cuánta plata hay a favor.",
            },
          },
          {
            src: "/work/folkways/email-part-credit.webp",
            alt: {
              en: "Cashback credit of $22.30 with the button Shop with cashback",
              es: "Crédito de $22.30 con el botón Shop with cashback",
            },
            title: { en: "The amount and the button, together", es: "El monto y el botón, juntos" },
            text: {
              en: "One big number and one button, so the next step is clear.",
              es: "Un número grande y un solo botón, así el paso siguiente queda claro.",
            },
          },
          {
            src: "/work/folkways/email-part-ideas.webp",
            alt: {
              en: "Three ideas on how to spend the cashback",
              es: "Tres ideas para usar el cashback",
            },
            title: { en: "Three ideas to spend it", es: "Tres ideas para gastarlo" },
            text: {
              en: "They help people who don’t know what to buy yet.",
              es: "Ayudan a quien todavía no sabe qué comprar.",
            },
          },
        ],
      },
      layout: "three",
      figures: [
        {
          kind: "screenshot",
          src: "/work/folkways/email-cashback.webp",
          width: 1200,
          height: 5884,
          caption: {
            en: "To bring customers back. It reminds them of the cashback they have left and shows three ways to spend it.",
            es: "Para que vuelvan a comprar. Les recuerda el cashback que tienen a favor y les muestra tres formas de usarlo.",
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
            en: "To turn buyers into members. It opens with the 10% discount and compares the two club plans.",
            es: "Para que un comprador se haga socio. Arranca con el 10% de descuento y compara los dos planes del club.",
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
            en: "To sell gifts for the holidays. It shows the boxes, the gift certificate and the last day to order.",
            es: "Para vender regalos en las fiestas. Muestra las cajas, el gift certificate y hasta cuándo se puede pedir.",
          },
          ratio: "9/16",
          label: "Email · Holiday",
        },
      ],
    },
  ],
};

/** The detail lifted out of the product page */
export const details = {
  title: { en: "Grape, country and region, at a glance", es: "Uva, país y región, a la vista" },
  text: {
    en: "They sit next to the bottle, so nobody has to look for them in the description.",
    es: "Están al lado de la botella, así nadie tiene que buscarlos en la descripción.",
  },
  note: {
    en: "My page design, recreated here with a wine from the catalog. Price not shown.",
    es: "Mi diseño de la página, recreado acá con un vino del catálogo. Sin el precio.",
  },
  pageAlt: {
    en: "Folkways product page with a bottle of Akutain Rioja Cosecha",
    es: "Página de producto de Folkways con una botella de Akutain Rioja Cosecha",
  },
  detailAlt: {
    en: "Wine details. Country: Spain. Grape: Garnacha, Tempranillo. Region: Rioja",
    es: "Datos del vino. País: España. Uva: Garnacha, Tempranillo. Región: Rioja",
  },
};

/** The subscription, lifted out of the same page */
export const subscription = {
  title: {
    en: "Subscribe & Save, right where people decide",
    es: "Subscribe & Save, justo donde se decide la compra",
  },
  text: {
    en: "It comes selected, with the savings in sight. Below it, what usually holds people back: shipping and commitment.",
    es: "Aparece elegida, con el ahorro a la vista. Abajo responde lo que suele frenar: el envío y el compromiso.",
  },
  note: details.note,
  pageAlt: {
    en: "Purchase options on the Folkways product page",
    es: "Opciones de compra en la página de producto de Folkways",
  },
  detailAlt: {
    en: "Subscribe & Save, save up to 15%. Free shipping, no commitment, cancel anytime, exclusive wines",
    es: "Subscribe & Save, hasta 15% de ahorro. Envío gratis, sin compromiso, se cancela cuando quieras, vinos exclusivos",
  },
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
