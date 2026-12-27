import type { StandardCase } from "./types";

export const pawRoyalty: StandardCase = {
  eyebrow: {
    en: "Paw Royalty, identity and e-commerce",
    es: "Paw Royalty, identidad y e-commerce",
  },
  intro: {
    en: "Paw Royalty is a pet supplement brand that was getting ready to launch in the US. It already had a logo, colors and a typeface. I built the rest of the identity while I built the store.",
    es: "Paw Royalty es una marca de suplementos para mascotas que se preparaba para salir en Estados Unidos. Ya tenía logo, colores y tipografía. Armé el resto de la identidad mientras construía la tienda.",
  },
  role: {
    en: "Brand identity, UI design and Shopify development",
    es: "Identidad de marca, diseño UI y desarrollo en Shopify",
  },
  scope: {
    en: "Identity system, Shopify store, B2B portal, HubSpot emails",
    es: "Sistema de identidad, tienda Shopify, portal B2B, emails en HubSpot",
  },
  coverAlt: {
    en: "The Paw Royalty store on a tablet",
    es: "La tienda de Paw Royalty en una tablet",
  },
  summary: {
    start: {
      en: "They had a logo, colors and a typeface, but no store",
      es: "Tenían logo, colores y tipografía, pero no una tienda",
    },
    contribution: {
      en: "Identity, Shopify store, wholesale section and emails",
      es: "Identidad, tienda en Shopify, sección mayorista y emails",
    },
    result: {
      en: "Paw Royalty sells to pet owners and to retailers from the same online store",
      es: "Paw Royalty vende a dueños de mascotas y a comercios desde la misma tienda online",
    },
    detail: {
      en: "Pet owners can subscribe and get 15% off. Retailers sign in to their own account and see wholesale prices.",
      es: "Quien compra para su mascota se puede suscribir con 15% de descuento. Los comercios entran con su cuenta y ven precios mayoristas.",
    },
  },
  decisions: [
    {
      title: {
        en: "Define the identity inside the store",
        es: "Definir la identidad en la misma tienda",
      },
      why: {
        en: "The brand was about to launch in the US. I settled titles, buttons and photos on the real pages.",
        es: "La marca se preparaba para salir en Estados Unidos. Resolví títulos, botones y fotos en las páginas reales.",
      },
    },
    {
      title: {
        en: "Put the subscription next to the price",
        es: "Poner la suscripción al lado del precio",
      },
      why: {
        en: "People choose it at the moment they decide to buy, without leaving the page.",
        es: "Se elige en el momento de decidir la compra, sin salir de la página.",
      },
    },
    {
      title: {
        en: "One store for pet owners and retailers",
        es: "Una sola tienda para el público y los comercios",
      },
      why: {
        en: "Retailers log in and see wholesale prices, so Paw Royalty looks after a single site.",
        es: "Los comercios entran con su cuenta y ven precios mayoristas, así Paw Royalty mantiene un solo sitio.",
      },
    },
  ],
  changes: {
    title: { en: "What changed at Paw Royalty", es: "Qué cambió en Paw Royalty" },
    rows: [
      {
        label: { en: "Brand", es: "Marca" },
        before: {
          en: "A logo, colors and a typeface, with no usage rules",
          es: "Logo, colores y tipografía, sin reglas de uso",
        },
        now: {
          en: "The same identity in the store, the wholesale section and the emails",
          es: "La misma identidad en la tienda, la sección mayorista y los emails",
        },
      },
      {
        label: { en: "Sales to pet owners", es: "Venta al público" },
        before: { en: "They had no store", es: "No tenían tienda" },
        now: {
          en: "A Shopify store with subscriptions and a quiz to choose a supplement",
          es: "Tienda en Shopify con suscripción y un quiz para elegir el suplemento",
        },
      },
      {
        label: { en: "Sales to retailers", es: "Venta a comercios" },
        before: { en: "They had nowhere to place orders", es: "No tenían dónde hacer pedidos" },
        now: {
          en: "A section with wholesale prices and quick ordering",
          es: "Una sección con precios mayoristas y pedido rápido",
        },
      },
    ],
  },
  chapters: [
    {
      title: {
        en: "I designed and coded the store on Shopify",
        es: "Diseñé y programé la tienda en Shopify",
      },
      text: [
        {
          en: "I worked out the identity in the store itself: heading sizes, buttons, photos on light blue and where the certification badges go. I coded the theme in Shopify Liquid, with help from AI.",
          es: "Fui definiendo la identidad en la misma tienda: el tamaño de los títulos, los botones, las fotos sobre fondo celeste y dónde van los sellos de certificación. Programé el theme en Shopify Liquid, con ayuda de IA.",
        },
      ],
      layout: "one",
      figures: [
        {
          kind: "screenshot",
          src: "/work/paw-royalty/home.webp",
          width: 1440,
          height: 7464,
          caption: {
            en: "Homepage. The logo, palette and type in use: best sellers, why choose the brand and a guide to pick a supplement.",
            es: "Homepage. El logo, la paleta y la tipografía en uso: más vendidos, por qué elegir la marca y una guía para elegir el suplemento.",
          },
          ratio: "16/9",
          label: "Paw Royalty · Home",
        },
      ],
    },
    {
      title: {
        en: "I designed the product page so people know what they’re buying",
        es: "Diseñé la página de producto para que se entienda qué se compra",
      },
      text: [
        {
          en: "Ingredients, certifications and FAQs are all on the same page. The subscription option sits next to the price. And if someone doesn’t know which supplement to pick, a quiz recommends one.",
          es: "En la misma página están los ingredientes, las certificaciones y las preguntas frecuentes. La suscripción aparece al lado del precio. Y si alguien no sabe qué suplemento elegir, hay un quiz que le recomienda uno.",
        },
      ],
      layout: "two",
      figures: [
        {
          kind: "screenshot",
          src: "/work/paw-royalty/subscribe-and-save.webp",
          width: 1440,
          height: 3612,
          caption: {
            en: "Subscribe & Save page. Pick a formula and how often it ships, and save 15% on every order.",
            es: "Página de Subscribe & Save. Se elige la fórmula y cada cuánto llega, con 15% de ahorro en cada pedido.",
          },
          ratio: "4/3",
          label: "Subscribe & Save",
        },
        {
          kind: "screenshot",
          src: "/work/paw-royalty/quiz.webp",
          width: 1200,
          height: 1203,
          caption: {
            en: "Wellness quiz. It asks about breed, age and health goals and recommends a formula.",
            es: "Quiz de bienestar. Pregunta raza, edad y objetivos de salud y recomienda una fórmula.",
          },
          ratio: "4/3",
          label: "Quiz",
        },
      ],
      special: true,
    },
    {
      title: {
        en: "I added a section for selling to retailers",
        es: "Agregué una sección para vender a comercios",
      },
      text: [
        {
          en: "Each retailer signs in, sees wholesale prices and orders from a quick list. Everyone else sees the regular store. Paw Royalty doesn’t have to maintain a second site.",
          es: "Cada comercio entra con su cuenta, ve los precios mayoristas y arma el pedido desde una lista rápida. El resto de la gente ve la tienda normal. Paw Royalty no necesita mantener otro sitio.",
        },
      ],
      layout: "one",
      figures: [
        {
          kind: "screenshot",
          src: "/work/paw-royalty/wholesale-portal.webp",
          width: 1920,
          height: 4984,
          caption: {
            en: "The wholesale portal before signing in: terms, how ordering works and the product list. Prices only show up with a retailer’s account.",
            es: "El portal mayorista antes de entrar: condiciones, cómo funciona el pedido y lista de productos. Los precios aparecen solo con la cuenta del comercio.",
          },
          ratio: "16/10",
          label: { en: "B2B portal", es: "Portal B2B" },
        },
      ],
    },
    {
      title: { en: "I designed the emails in HubSpot", es: "Diseñé los emails en HubSpot" },
      text: [
        {
          en: "Each one goes out at a different moment: the first order, the subscription and the welcome to a formula. They use the same typeface, colors and photos as the store, so it’s clear they come from Paw Royalty.",
          es: "Cada uno acompaña un momento distinto: la primera compra, la suscripción y la bienvenida a una fórmula. Usan la misma tipografía, los mismos colores y las mismas fotos que la tienda, así se reconoce que son de Paw Royalty.",
        },
      ],
      emailPlan: {
        title: {
          en: "How the subscription email is planned",
          es: "Cómo está pensado el email de suscripción",
        },
        width: 600,
        height: 333,
        parts: [
          {
            src: "/work/paw-royalty/email-part-discount.webp",
            alt: {
              en: "Email title: Subscribe & Save 15% off",
              es: "Título del email: Subscribe & Save 15% off",
            },
            title: { en: "The savings come first", es: "El ahorro se lee primero" },
            text: {
              en: "The 15% is above the products, in the biggest type.",
              es: "El 15% está arriba de los productos, en la letra más grande.",
            },
          },
          {
            src: "/work/paw-royalty/email-part-code.webp",
            alt: {
              en: "Button Shop all supplements with the code Royal-Sub below",
              es: "Botón Shop all supplements con el código Royal-Sub abajo",
            },
            title: { en: "The code sits under the button", es: "El código, debajo del botón" },
            text: {
              en: "What to do and what to type are in the same place.",
              es: "Qué hacer y qué código usar están en el mismo lugar.",
            },
          },
          {
            src: "/work/paw-royalty/email-part-formulas.webp",
            alt: {
              en: "Two formulas, each with its Subscribe now button",
              es: "Dos fórmulas, cada una con su botón Subscribe now",
            },
            title: { en: "One button per formula", es: "Un botón por fórmula" },
            text: {
              en: "People who already know which one they want go straight to it.",
              es: "Quien ya sabe cuál quiere va directo a esa.",
            },
          },
        ],
      },
      layout: "three",
      figures: [
        {
          kind: "screenshot",
          src: "/work/paw-royalty/email-launch.webp",
          width: 599,
          height: 2987,
          caption: {
            en: "To get the first order. It introduces the best sellers and gives a code to try them.",
            es: "Para conseguir la primera compra. Presenta los más vendidos y da un código para probarlos.",
          },
          ratio: "9/16",
          label: "Email · HubSpot",
        },
        {
          kind: "screenshot",
          src: "/work/paw-royalty/email-subscribe-and-save.webp",
          width: 600,
          height: 2518,
          caption: {
            en: "To get people to subscribe. Each formula has its own button, so they go straight to the one they want.",
            es: "Para sumar suscripciones. Cada fórmula tiene su botón y lleva directo a la que se necesita.",
          },
          ratio: "9/16",
          label: "Email · HubSpot",
        },
        {
          kind: "screenshot",
          src: "/work/paw-royalty/email-calming-welcome.webp",
          width: 600,
          height: 2229,
          caption: {
            en: "To welcome people with one formula, Calming. It gives a first-order discount, explains the ingredients and shows reviews.",
            es: "Para dar la bienvenida con una fórmula, Calming. Da un descuento en la primera compra, explica los ingredientes y muestra reseñas.",
          },
          ratio: "9/16",
          label: "Email · HubSpot",
        },
      ],
    },
  ],
};

/** The detail lifted out of the product page */
export const subscription = {
  title: {
    en: "The subscription is right next to the price",
    es: "La suscripción está al lado del precio",
  },
  text: {
    en: "Shoppers choose how often they get the product and pay 15% less.",
    es: "Quien compra elige cada cuánto recibe el producto y paga 15% menos.",
  },
  pageAlt: { en: "Paw Royalty product page", es: "Página de producto de Paw Royalty" },
  detailAlt: {
    en: "Purchase options: one time, or every 3, 4, 6, 8 or 12 weeks with 15% off",
    es: "Opciones de compra: una sola vez o cada 3, 4, 6, 8 o 12 semanas con 15% de descuento",
  },
};
