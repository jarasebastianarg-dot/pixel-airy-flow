import type { StandardCase } from "./types";

export const pawRoyalty: StandardCase = {
  eyebrow: {
    en: "Paw Royalty, identity and e-commerce",
    es: "Paw Royalty, identidad y e-commerce",
  },
  intro: {
    en: "Paw Royalty was about to launch its pet supplements in the US with a logo, colors and a typeface, but no store and no rules for using the brand. It also had two kinds of customers: pet owners and retailers. I built the identity and the store at the same time.",
    es: "Paw Royalty estaba por lanzar sus suplementos para mascotas en Estados Unidos con un logo, colores y una tipografía, pero sin tienda ni reglas para usar la marca. Además les vende a dos públicos: dueños de mascotas y comercios. Armé la identidad y la tienda al mismo tiempo.",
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
          en: "I coded the theme in Shopify Liquid, with help from AI. Heading sizes, buttons, photos on light blue and the place of the certification badges were all settled there.",
          es: "Programé el theme en Shopify Liquid, con ayuda de IA. Ahí definí el tamaño de los títulos, los botones, las fotos sobre fondo celeste y dónde van los sellos de certificación.",
        },
      ],
      decision: {
        title: {
          en: "Define the identity inside the store",
          es: "Definir la identidad en la misma tienda",
        },
        why: {
          en: "The launch was close. On a real page you can tell right away whether a title, a button or a photo works.",
          es: "El lanzamiento estaba cerca. En una página real se ve enseguida si un título, un botón o una foto funciona.",
        },
      },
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
          en: "Ingredients, certifications and FAQs are all on the same page. The subscription also has its own page, which explains it in three steps.",
          es: "En la misma página están los ingredientes, las certificaciones y las preguntas frecuentes. La suscripción tiene además su propia página, que la explica en tres pasos.",
        },
      ],
      decision: {
        title: {
          en: "Put the subscription next to the price",
          es: "Poner la suscripción al lado del precio",
        },
        why: {
          en: "People choose it at the moment they decide to buy, without leaving the page.",
          es: "Se elige en el momento de decidir la compra, sin salir de la página.",
        },
      },
      layout: "one",
      figures: [
        {
          kind: "screenshot",
          src: "/work/paw-royalty/subscribe-steps.webp",
          width: 2160,
          height: 1140,
          whole: {
            phone: {
              src: "/work/paw-royalty/subscribe-steps-phone.webp",
              width: 780,
              height: 1234,
            },
          },
          caption: {
            en: "The Subscribe & Save page: pick the formula, choose how often it ships and save 15% on every order.",
            es: "La página de Subscribe & Save: se elige la fórmula, cada cuánto llega y se ahorra 15% en cada pedido.",
          },
          ratio: "2160/1140",
          label: "Subscribe & Save",
        },
      ],
      special: true,
    },
    {
      title: {
        en: "I designed a quiz that recommends the right supplement for each pet",
        es: "Diseñé un quiz que recomienda el suplemento para cada mascota",
      },
      text: [
        {
          en: "With several formulas that look alike, it’s easy to leave without choosing. The quiz does what a good salesperson would: it asks, recommends and gives a reason to buy.",
          es: "Con varias fórmulas parecidas, es fácil irse sin elegir. El quiz hace lo que haría un buen vendedor: pregunta, recomienda y da un motivo para comprar.",
        },
      ],
      layout: "one",
      closeUp: {
        title: {
          en: "How the quiz helps people decide",
          es: "Cómo ayuda el quiz a decidirse",
        },
        width: 884,
        height: 678,
        parts: [
          {
            src: "/work/paw-royalty/quiz-start.webp",
            alt: {
              en: "First screen of the quiz: finish it and get 15% off your next order",
              es: "Primera pantalla del quiz: quien lo termina tiene 15% de descuento en su próxima compra",
            },
            title: { en: "It opens with the reward", es: "Arranca con el premio" },
            text: {
              en: "Finishing it gets you 15% off your next order, so there’s a reason to answer.",
              es: "Quien lo termina tiene 15% de descuento en su próxima compra. Así hay un motivo para responder.",
            },
          },
          {
            src: "/work/paw-royalty/quiz-goals.webp",
            alt: {
              en: "Quiz question: What would you like to improve or support? Hip and joint mobility is selected",
              es: "Pregunta del quiz: qué te gustaría mejorar. Está marcada la movilidad de cadera y articulaciones",
            },
            title: { en: "It asks about the pet", es: "Pregunta por la mascota" },
            text: {
              en: "What to improve, age, activity and symptoms. The recommendation comes from those answers.",
              es: "Qué se quiere mejorar, la edad, la actividad y los síntomas. De ahí sale la recomendación.",
            },
          },
          {
            src: "/work/paw-royalty/quiz-gift.webp",
            alt: {
              en: "Last screen of the quiz: where should we send your exclusive code?",
              es: "Última pantalla del quiz: a dónde mandamos tu código exclusivo",
            },
            title: { en: "The code arrives by email", es: "El código llega por email" },
            text: {
              en: "The customer gets the discount, and Paw Royalty can keep writing with advice for that pet.",
              es: "El cliente se lleva el descuento y Paw Royalty puede seguir escribiéndole con consejos para esa mascota.",
            },
          },
        ],
      },
    },
    {
      title: {
        en: "I added a section for selling to retailers",
        es: "Agregué una sección para vender a comercios",
      },
      text: [
        {
          en: "Each retailer signs in, sees wholesale prices and orders from a quick list. Everyone else sees the regular store.",
          es: "Cada comercio entra con su cuenta, ve los precios mayoristas y arma el pedido desde una lista rápida. El resto de la gente ve la tienda normal.",
        },
      ],
      decision: {
        title: {
          en: "One store for pet owners and retailers",
          es: "Una sola tienda para el público y los comercios",
        },
        why: {
          en: "Paw Royalty looks after a single site, and retailers find the same brand they sell.",
          es: "Paw Royalty mantiene un solo sitio, y los comercios encuentran la misma marca que venden.",
        },
      },
      layout: "one",
      figures: [
        {
          kind: "screenshot",
          src: "/work/paw-royalty/wholesale-account.webp",
          width: 2160,
          height: 1278,
          whole: {
            phone: {
              src: "/work/paw-royalty/wholesale-account-phone.webp",
              width: 780,
              height: 1686,
            },
          },
          caption: {
            en: "What a retailer sees after signing in: their rate by quantity and a list to order from without opening each product. Recreated from my own account, with the wholesale prices hidden.",
            es: "Lo que ve un mayorista al entrar con su cuenta: su precio según la cantidad y una lista para pedir sin abrir cada producto. Recreada a partir de mi cuenta, con los precios mayoristas ocultos.",
          },
          ratio: "2160/1278",
          label: { en: "B2B portal · Signed in", es: "Portal B2B · Con la cuenta iniciada" },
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
      closeUp: {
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
          label: { en: "Email · First order", es: "Email · Primera compra" },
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
          label: { en: "Email · Subscription", es: "Email · Suscripción" },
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
          label: "Email · Calming",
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
