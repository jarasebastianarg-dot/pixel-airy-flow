import type { Need } from "@/components/site/ContactForm";
import type { Picture } from "@/content/pictures";
import type { CaseStudy } from "@/lib/caseStudies";

/**
 * Service pages (/services/$slug). Each page targets what a client searches
 * for when hiring ("freelance brand identity designer", "Shopify developer"...)
 * and answers it with facts from real projects. Copy lives here in EN and ES.
 */

/** The case shown on a service or topic page, told for that search */
export type FeaturedCopy = { title: string; start: string; contribution: string; result: string };

type Copy = {
  /** Short name used in nav, cards and breadcrumbs */
  name: string;
  /** Page <title> */
  title: string;
  /** Meta description */
  description: string;
  /** H1 */
  headline: string;
  intro: string;
  price: { amount: string; time: string; revisions: string };
  forWho: string[];
  deliverables: string[];
  featured: FeaturedCopy;
  faq: { q: string; a: string }[];
};

export type Service = {
  slug:
    | "brand-identity"
    | "shopify-stores"
    | "landing-pages-email"
    | "ai-design-workflows"
    | "packaging-design";
  featured: CaseStudy["slug"];
  /** Photo for the featured case, when it is not the cover of the case */
  featuredImage?: string;
  /** Real work at the top of the page */
  picture: Picture;
  /** Image for shared links */
  ogImage: string;
  /** What the contact form starts with when the visitor comes from this page */
  need?: Need;
  /** Other cases, under the featured one */
  related: CaseStudy["slug"][];
  tools: string[];
  /** Schema.org serviceType */
  serviceType: string;
  /** false: quoted case by case, so the page says "Price" instead of "From" */
  fixedPrice?: false;
  en: Copy;
  es: Copy;
};

export const services: Service[] = [
  {
    slug: "brand-identity",
    picture: "logos",
    ogImage: "/og/build.jpg",
    need: "identity",
    featured: "build",
    related: ["xtendo-global", "elevate-local"],
    tools: ["Illustrator", "Photoshop", "InDesign", "Figma", "After Effects"],
    serviceType: "Brand identity design",
    en: {
      name: "Brand identity & brand manuals",
      title: "Freelance Brand Identity Designer | Sebastián Jara",
      description:
        "I design your logo, colors, type and photo style, and the brand manual and templates that help your team use them. From USD 600. Remote, English and Spanish.",
      headline: "I design your brand identity and the manual that helps your team use it right.",
      intro:
        "You get the logo, colors, typeface and photo style, explained in a brand manual, along with ready-to-use templates. I can also train your team and design the first campaigns, landing pages or packaging.",
      price: { amount: "USD 600", time: "2 to 4 weeks", revisions: "2 revision rounds" },
      forWho: [
        "New brands that need an identity from zero.",
        "Companies with a logo but no visual system, where every team makes pieces its own way.",
        "Agencies and B2B companies that need guidelines for teams in several countries.",
      ],
      deliverables: [
        "Logo system: main logo, variations, safe area and incorrect uses.",
        "Color palette with values for screen and print.",
        "Typography system with sizes for titles and body text.",
        "Brand manual (PDF) with voice and tone, photography, web, social media and co-branding rules.",
        "Templates: presentations, social posts, documents, email signatures or business cards.",
        "Optional: packaging, logo animation, sub-brands and team training.",
      ],
      featured: {
        title: "A new brand for Build, a company that designs and builds trade show stands",
        start: "The logo and sales material only talked about construction.",
        contribution: "Logo, colors, typeface, sales deck and a brand video.",
        result: "The deck they take to every client now shows that they design their stands, too.",
      },
      faq: [
        {
          q: "How long does a brand identity project take?",
          a: "The identity with its short manual takes 2 to 4 weeks, with 2 revision rounds. The complete brand, with an extended manual, store and emails, takes 8 to 10. The exact date goes in the proposal and the contract.",
        },
        {
          q: "Do you only design the logo?",
          a: "No. I also design the colors, type and templates, and write the manual that explains how to use it all.",
        },
        {
          q: "Can you work with a logo we already have?",
          a: "Yes. At Xtendo an outside studio had made the logo and I built everything else: the look, the manual, the sub-brand and the templates.",
        },
      ],
    },
    es: {
      name: "Identidad de marca y manuales",
      title: "Diseñador de identidad de marca freelance | Sebastián Jara",
      description:
        "Diseño tu logo, colores, tipografía y estilo de fotos, y el manual de marca con plantillas para que tu equipo lo use bien. Desde USD 600. Remoto.",
      headline: "Diseño la identidad de tu marca y el manual para que tu equipo la use bien.",
      intro:
        "Te entrego el logo, los colores, la tipografía y el estilo de las fotos, explicados en un manual, con plantillas listas para usar. También puedo capacitar a tu equipo y diseñar las primeras campañas, landing pages o packaging.",
      price: { amount: "USD 600", time: "2 a 4 semanas", revisions: "2 rondas de cambios" },
      forWho: [
        "Marcas nuevas que necesitan una identidad desde cero.",
        "Empresas con logo pero sin sistema visual, donde cada equipo hace las piezas a su manera.",
        "Agencias y empresas B2B que necesitan reglas para equipos en varios países.",
      ],
      deliverables: [
        "Sistema de logo: logo principal, variantes, área de resguardo y usos incorrectos.",
        "Paleta de colores con valores para pantalla e impresión.",
        "Sistema tipográfico con tamaños para títulos y textos.",
        "Manual de marca (PDF) con tono de voz, fotografía, web, redes y co-branding.",
        "Plantillas: presentaciones, posteos, documentos, firmas de email o tarjetas.",
        "Opcional: packaging, animación del logo, sub-marcas y capacitación del equipo.",
      ],
      featured: {
        title: "La marca nueva de Build, una empresa que diseña y construye stands",
        start: "El logo y el material de ventas hablaban solo de construcción.",
        contribution: "Logo, colores, tipografía, presentación comercial y un video de marca.",
        result:
          "La presentación que llevan a cada cliente ahora muestra que también diseñan los stands.",
      },
      faq: [
        {
          q: "¿Cuánto tarda un proyecto de identidad de marca?",
          a: "La identidad con su manual corto lleva de 2 a 4 semanas, con 2 rondas de cambios. La marca completa, con manual extendido, tienda y emails, lleva de 8 a 10. La fecha exacta queda en la propuesta y en el contrato.",
        },
        {
          q: "¿Solo diseñás el logo?",
          a: "No. También diseño los colores, la tipografía y las plantillas, y escribo el manual que explica cómo usar todo.",
        },
        {
          q: "¿Podés trabajar con un logo que ya tenemos?",
          a: "Sí. En Xtendo el logo lo había hecho un estudio externo y yo armé todo lo demás: la estética, el manual, la sub-marca y las plantillas.",
        },
      ],
    },
  },
  {
    slug: "shopify-stores",
    picture: "shopify",
    ogImage: "/og/paw-royalty.jpg",
    need: "website",
    featured: "paw-royalty",
    related: ["folkways", "b-way"],
    tools: ["Shopify", "Liquid", "HTML / CSS", "HubSpot"],
    serviceType: "Shopify store design and development",
    en: {
      name: "Shopify store design & development",
      title: "Freelance Shopify Designer & Developer | Sebastián Jara",
      description:
        "I design and code custom Shopify stores in Liquid: new stores, redesigns, migrations, subscriptions and B2B wholesale. From USD 900. Remote.",
      headline: "I design and code your Shopify store.",
      intro:
        "I don’t use bought themes. I code the store in Shopify Liquid, HTML and CSS, so it matches the design and your team can edit it without installing an app for every little thing. I also set up the emails for your customers.",
      price: { amount: "USD 900", time: "3 to 5 weeks", revisions: "3 revision rounds" },
      forWho: [
        "Brands launching their first Shopify store.",
        "Stores that outgrew their theme and need a redesign.",
        "Brands that need custom features: subscriptions, quizzes or a B2B wholesale section.",
      ],
      deliverables: [
        "Store design: home, collection, product, cart and landing pages.",
        "Theme coded in Liquid with native sections your team can edit.",
        "Store redesigns and rebuilds, including large catalogs.",
        "Subscribe & Save, product quizzes and wholesale prices for the retailers you approve.",
        "Email flows and campaigns in HubSpot (or the platform you already use), designed and built.",
      ],
      featured: {
        title: "The online store for Paw Royalty, a pet supplement brand",
        start: "They were getting ready to launch in the US and had no store.",
        contribution:
          "I designed and coded the store, with subscriptions, a quiz and a wholesale section.",
        result: "They sell to pet owners and to retailers from the same site.",
      },
      faq: [
        {
          q: "Do you use ready-made Shopify themes?",
          a: "No. I code the theme in Liquid so the store matches the design and doesn’t depend on extra apps for basic features.",
        },
        {
          q: "Can you redesign the Shopify store I already have?",
          a: "Yes. For Folkways, a wine store with more than 2,000 products, I rebuilt the whole storefront and replaced several apps with native sections.",
        },
        {
          q: "Can you build my store from scratch?",
          a: "Yes. For Paw Royalty I designed the brand and built the Shopify store from zero for its launch in the US.",
        },
        {
          q: "Can you set up wholesale prices for B2B customers?",
          a: "Yes. For Paw Royalty I built a B2B section where customers with a b2b tag see wholesale prices with their discounts and a price guide, while everyone else sees the regular store. Since April 2026, Shopify also includes its own wholesale features in every plan, so first I check whether those are enough for you.",
        },
      ],
    },
    es: {
      name: "Diseño y armado de tiendas en Shopify",
      title: "Diseñador Shopify freelance en Argentina | Sebastián Jara",
      description:
        "Diseño y programo tiendas Shopify a medida en Liquid: tiendas nuevas, rediseños, migraciones, suscripciones y venta mayorista. Desde USD 900.",
      headline: "Diseño y programo tu tienda en Shopify.",
      intro:
        "No uso temas comprados. Programo la tienda en Shopify Liquid, HTML y CSS, para que quede como la diseñamos y tu equipo pueda editarla sin instalar una app para cada cosa. También armo los emails para tus clientes.",
      price: { amount: "USD 900", time: "3 a 5 semanas", revisions: "3 rondas de cambios" },
      forWho: [
        "Marcas que lanzan su primera tienda en Shopify.",
        "Tiendas que quedaron chicas con su tema y necesitan un rediseño.",
        "Marcas que necesitan funciones a medida: suscripciones, quizzes o una sección mayorista B2B.",
      ],
      deliverables: [
        "Diseño de la tienda: home, colecciones, producto, carrito y landing pages.",
        "Tema programado en Liquid con secciones nativas que tu equipo puede editar.",
        "Rediseño y rearmado de tiendas, incluso con catálogos grandes.",
        "Subscribe & Save, quizzes de producto y precios mayoristas para los comercios que apruebes.",
        "Flujos y campañas de email en HubSpot (o la plataforma que ya uses), diseñados y armados.",
      ],
      featured: {
        title: "La tienda online de Paw Royalty, una marca de suplementos para mascotas",
        start: "Se preparaban para salir en Estados Unidos y no tenían tienda.",
        contribution:
          "Diseñé y programé la tienda, con suscripción, un quiz y una sección mayorista.",
        result: "Venden a dueños de mascotas y a comercios desde el mismo sitio.",
      },
      faq: [
        {
          q: "¿Usás temas de Shopify ya hechos?",
          a: "No. Programo el tema en Liquid para que la tienda respete el diseño y no dependa de apps extra para funciones básicas.",
        },
        {
          q: "¿Podés rediseñar la tienda Shopify que ya tengo?",
          a: "Sí. Para Folkways, una tienda de vinos con más de 2.000 productos, rearmé toda la tienda y reemplacé varias apps por secciones nativas.",
        },
        {
          q: "¿Podés armar mi tienda desde cero?",
          a: "Sí. Para Paw Royalty diseñé la marca y armé la tienda Shopify desde cero para su lanzamiento en Estados Unidos.",
        },
        {
          q: "¿Podés armar precios mayoristas para clientes B2B?",
          a: "Sí. Para Paw Royalty armé una sección B2B donde los clientes con el tag b2b ven precios mayoristas con sus descuentos y una tabla guía, y el resto ve la tienda normal. Desde abril de 2026, Shopify también incluye funciones mayoristas propias en todos los planes, así que primero reviso si con eso te alcanza.",
        },
      ],
    },
  },
  {
    slug: "landing-pages-email",
    picture: "campaigns",
    ogImage: "/og/xtendo-global.jpg",
    need: "website",
    featured: "xtendo-global",
    featuredImage: "/work/xtendo/webinar-landing-page.webp",
    related: ["paw-royalty", "folkways"],
    tools: ["HubSpot", "Figma", "Claude", "Make"],
    serviceType: "Landing page and email design",
    en: {
      name: "Landing pages & email in HubSpot",
      title: "HubSpot Landing Page & Email Designer | Sebastián Jara",
      description:
        "I design and build landing pages, forms and email flows in HubSpot, on your brand and ready to send. For webinars, campaigns and e-commerce.",
      headline: "I design and build landing pages and emails in HubSpot.",
      intro:
        "I take care of the whole campaign: the landing page with its form, the invitation and follow-up emails, and the social posts to promote it. Every piece uses your brand, and I hand it over up and running.",
      price: { amount: "USD 900", time: "3 to 5 weeks", revisions: "3 revision rounds" },
      forWho: [
        "B2B companies that run webinars and campaigns in HubSpot.",
        "E-commerce brands that sell through email flows.",
        "Marketing teams that need to launch campaigns faster without losing quality.",
      ],
      deliverables: [
        "Campaign and webinar landing pages with forms connected to your CRM.",
        "Invitation, reminder and follow-up emails.",
        "Email flows in HubSpot (or the platform you already use): welcome, cart, cashback and subscription.",
        "Reusable templates so your team can launch the next campaign on its own.",
        "Campaigns in several languages (Spanish, Portuguese, English).",
      ],
      featured: {
        title: "Webinars for Xtendo Global, a B2B company of 1,700+ people",
        start: "Preparing a full webinar took 3 or 4 days.",
        contribution:
          "A workflow for making the deck, the landing page, the emails and the promo pieces.",
        result:
          "It now takes me 1 day. For the webinar on demand peaks, 23.7% of landing page visitors signed up.",
      },
      faq: [
        {
          q: "Do you design or also build the pages?",
          a: "Both. I design them and build them in HubSpot, or in the platform you already use.",
        },
        {
          q: "Can you make campaigns in Spanish and Portuguese?",
          a: "Yes. At Xtendo I build landing pages and emails for different countries and languages on the same brand system.",
        },
        {
          q: "How fast can a landing page be ready?",
          a: "The first project takes 3 to 5 weeks, because it includes design, build and 3 revision rounds. The campaigns that follow go out much faster, because the templates are already there.",
        },
      ],
    },
    es: {
      name: "Landing pages y emails en HubSpot",
      title: "Landing pages y emails en HubSpot | Sebastián Jara",
      description:
        "Diseño y armo landing pages, formularios y flujos de email en HubSpot, con tu marca y listos para usar. Para webinars, campañas y e-commerce.",
      headline: "Diseño y armo landing pages y emails en HubSpot.",
      intro:
        "Me ocupo de la campaña completa: la landing con su formulario, los emails de invitación y seguimiento, y los posteos para difundirla. Uso tu marca en todas las piezas y te dejo todo funcionando.",
      price: { amount: "USD 900", time: "3 a 5 semanas", revisions: "3 rondas de cambios" },
      forWho: [
        "Empresas B2B que hacen webinars y campañas en HubSpot.",
        "Marcas de e-commerce que venden con flujos de email.",
        "Equipos de marketing que necesitan lanzar campañas más rápido sin perder calidad.",
      ],
      deliverables: [
        "Landing pages de campañas y webinars con formularios conectados a tu CRM.",
        "Emails de invitación, recordatorio y seguimiento.",
        "Flujos de email en HubSpot (o la plataforma que ya uses): bienvenida, carrito, cashback y suscripción.",
        "Plantillas reutilizables para que tu equipo lance la próxima campaña solo.",
        "Campañas en varios idiomas (español, portugués, inglés).",
      ],
      featured: {
        title: "Los webinars de Xtendo Global, una empresa B2B de más de 1.700 personas",
        start: "Preparar un webinar completo llevaba 3 o 4 días.",
        contribution:
          "Un flujo de trabajo para hacer la presentación, la landing, los emails y la promoción.",
        result:
          "Ahora me lleva 1 día. En el webinar de picos de demanda se inscribió el 23,7% de quienes visitaron la landing.",
      },
      faq: [
        {
          q: "¿Diseñás o también armás las páginas?",
          a: "Las dos cosas. Las diseño y las armo en HubSpot, o en la plataforma que ya uses.",
        },
        {
          q: "¿Podés hacer campañas en español y portugués?",
          a: "Sí. En Xtendo armo landings y emails para distintos países e idiomas con el mismo sistema de marca.",
        },
        {
          q: "¿En cuánto tiempo puede estar lista una landing?",
          a: "El primer proyecto lleva de 3 a 5 semanas, porque incluye diseño, armado y 3 rondas de cambios. Las campañas que siguen salen mucho más rápido, porque ya están las plantillas.",
        },
      ],
    },
  },
  {
    slug: "ai-design-workflows",
    picture: "ai",
    ogImage: "/og/xtendo-global.jpg",
    featured: "xtendo-global",
    related: [],
    tools: ["Claude", "Canva", "Figma"],
    serviceType: "AI design workflow consulting",
    fixedPrice: false,
    en: {
      name: "AI design workflows for teams",
      title: "AI Design Workflows for Teams | Sebastián Jara",
      description:
        "I turn your brand rules into an AI design system, prompts and templates, and train your team to make on-brand pieces faster. Remote, English and Spanish.",
      headline: "I build AI workflows that help your team design faster.",
      intro:
        "Starting from one document, your team makes a first version of the deck, landing page, emails and campaign pieces. The AI follows the rules in your brand manual, and a designer reviews everything and decides.",
      price: {
        amount: "Custom",
        time: "Depends on the process",
        revisions: "Price and timeline in writing after the brief",
      },
      forWho: [
        "Companies where the design team can’t keep up with requests.",
        "Marketing teams that need more pieces per week at the same quality.",
        "Design teams that want to use AI without losing the brand’s look.",
      ],
      deliverables: [
        "An AI workflow that turns one document into a deck, landing page, emails and campaign pieces, on brand.",
        "Visual rules and ready-to-use prompts for your design team.",
        "Editable templates for pieces where AI isn’t the right tool.",
        "Team training.",
      ],
      featured: {
        title: "An AI design system for the team at Xtendo Global",
        start: "A new brand, with every piece designed from scratch.",
        contribution:
          "I turned the manual’s rules into a system in Claude and trained the designers on the team.",
        result:
          "They make pieces with AI that already follow the brand, so there’s less to correct.",
      },
      faq: [
        {
          q: "Does AI design for you?",
          a: "No. The ideas and decisions are mine. I use AI to work faster and to help the team follow the brand rules.",
        },
        {
          q: "Which AI tools do you use?",
          a: "Mostly Claude. I pick whatever fits the tools your company already uses.",
        },
        {
          q: "Do we need a brand manual first?",
          a: "It helps a lot. If you don’t have one, I write it first and build the system on top of it.",
        },
      ],
    },
    es: {
      name: "Flujos de diseño con IA para equipos",
      title: "Flujos de diseño con IA para equipos | Sebastián Jara",
      description:
        "Paso las reglas de tu marca a un sistema de diseño con IA, prompts y plantillas, y capacito a tu equipo para producir más rápido. Remoto.",
      headline: "Armo flujos de trabajo con IA para que tu equipo diseñe más rápido.",
      intro:
        "Con un documento de base, tu equipo arma una primera versión de la presentación, la landing, los emails y las piezas de la campaña. La IA sigue las reglas de tu manual de marca, y un diseñador revisa todo y decide.",
      price: {
        amount: "A medida",
        time: "Según el proceso",
        revisions: "Precio y plazo por escrito después del brief",
      },
      forWho: [
        "Empresas donde el equipo de diseño no llega con todos los pedidos.",
        "Equipos de marketing que necesitan más piezas por semana con la misma calidad.",
        "Equipos de diseño que quieren usar IA sin perder la estética de la marca.",
      ],
      deliverables: [
        "Un flujo con IA que convierte un documento en presentación, landing, emails y piezas de campaña, con tu marca.",
        "Reglas visuales y prompts listos para tu equipo de diseño.",
        "Plantillas editables para las piezas donde la IA no es la herramienta indicada.",
        "Capacitación del equipo.",
      ],
      featured: {
        title: "Un sistema de diseño con IA para el equipo de Xtendo Global",
        start: "Una marca nueva, y cada pieza se diseñaba de cero.",
        contribution:
          "Pasé las reglas del manual a un sistema en Claude y capacité a los diseñadores del equipo.",
        result: "Hacen piezas con IA que ya respetan la marca, y necesitan menos correcciones.",
      },
      faq: [
        {
          q: "¿La IA diseña por vos?",
          a: "No. Las ideas y las decisiones son mías. Uso la IA para producir más rápido y para que el equipo respete las reglas de la marca.",
        },
        {
          q: "¿Qué herramientas de IA usás?",
          a: "Principalmente Claude. Elijo la que encaja con lo que tu empresa ya usa.",
        },
        {
          q: "¿Necesitamos tener un manual de marca antes?",
          a: "Ayuda mucho. Si no tienen uno, lo escribo primero y armo el sistema sobre esa base.",
        },
      ],
    },
  },
  {
    slug: "packaging-design",
    picture: "packaging",
    ogImage: "/og/packaging.jpg",
    featured: "b-way",
    related: ["elevate-local", "build"],
    tools: ["Illustrator", "Photoshop"],
    serviceType: "Packaging design",
    en: {
      name: "Packaging & label design",
      title: "Freelance Packaging & Label Designer | Sebastián Jara",
      description:
        "I design boxes and labels for your whole product line, with print-ready files, and review the proofs with your printer or factory. Remote, English and Spanish.",
      headline: "I design packaging and labels, with print-ready files.",
      intro:
        "I design the box or label for each product and make sure the whole line reads as one brand. I work on the die-cut and check proofs with the printer or factory before anything goes to print.",
      price: {
        amount: "USD 450",
        time: "Depends on the number of pieces",
        revisions: "Agreed in writing",
      },
      forWho: [
        "Brands launching their first product.",
        "Brands with several products that don’t look like one line yet.",
        "Brands that sell in stores and online, and need packaging that reads well in both.",
      ],
      deliverables: [
        "Design of the main box or label, which you approve before I move on to the rest.",
        "Adaptation to each product in the line, with its own color or graphic.",
        "Printed interiors and accessory labels, if the product needs them.",
        "Print files in vector PDF, with bleed and die lines, plus the editable files.",
        "Proof checks with the printer or factory.",
      ],
      featured: {
        title: "Packaging for every line at B-WAY, a barber tools brand",
        start: "Clippers, trimmers and hair dryers, each line with its own box.",
        contribution:
          "I designed the boxes and worked with the factory in China, from the die-cut to the final print run.",
        result:
          "Each line has its own color and lettering, and they all share the logo, the typeface and a printed interior.",
      },
      faq: [
        {
          q: "Do you work with factories in other countries?",
          a: "Yes. For B-WAY I worked directly with the factory in China, from approving the die-cut to the final print run.",
        },
        {
          q: "Can I hire you for a single label?",
          a: "Yes. Tell me what the product is and what size it needs to be, and I’ll send you a price in writing.",
        },
        {
          q: "Can you design the brand and the store, too?",
          a: "Yes. I can do the identity, the packaging and the Shopify store. If you already have a brand, I’ll work with it.",
        },
      ],
    },
    es: {
      name: "Packaging y etiquetas",
      title: "Diseñador de packaging y etiquetas | Sebastián Jara",
      description:
        "Diseño cajas y etiquetas para toda tu línea de productos, con archivos listos para imprenta, y reviso las pruebas con la imprenta o la fábrica.",
      headline: "Diseño packaging y etiquetas, con los archivos listos para imprenta.",
      intro:
        "Diseño la caja o la etiqueta de cada producto y me ocupo de que toda la línea se reconozca como una sola marca. Trabajo sobre el troquel y reviso las pruebas con la imprenta o la fábrica antes de imprimir.",
      price: {
        amount: "USD 450",
        time: "Según la cantidad de piezas",
        revisions: "Acordados por escrito",
      },
      forWho: [
        "Marcas que lanzan su primer producto.",
        "Marcas con varios productos que hoy no parecen de la misma línea.",
        "Marcas que venden en locales y online, y necesitan un envase que se lea bien en los dos lugares.",
      ],
      deliverables: [
        "Diseño de la caja o etiqueta principal, que aprobás antes de seguir con el resto.",
        "Adaptación a cada producto de la línea, con un color o un recurso propio.",
        "Interior impreso y etiquetas de accesorios, si el producto los lleva.",
        "Archivos para imprenta en PDF vectorial, con sangrado y troquel, más los editables.",
        "Revisión de las pruebas con la imprenta o la fábrica.",
      ],
      featured: {
        title: "El packaging de cada línea de B-WAY, una marca de herramientas para barberos",
        start: "Máquinas, trimmers y secadores, cada línea con su propia caja.",
        contribution:
          "Diseñé las cajas y trabajé con la fábrica en China, desde el troquel hasta la impresión final.",
        result:
          "Cada línea tiene su color y su lettering, y todas comparten el logo, la tipografía y el interior impreso.",
      },
      faq: [
        {
          q: "¿Trabajás con fábricas de otros países?",
          a: "Sí. Para B-WAY trabajé directo con la fábrica en China, desde que aprobábamos el troquel hasta la impresión final.",
        },
        {
          q: "¿Puedo pedirte una sola etiqueta?",
          a: "Sí. Contame qué producto es y en qué tamaño va, y te paso el precio por escrito.",
        },
        {
          q: "¿También podés diseñar la marca y la tienda?",
          a: "Sí. Puedo hacer la identidad, el packaging y la tienda en Shopify. Si ya tenés marca, trabajo sobre la que tenés.",
        },
      ],
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
