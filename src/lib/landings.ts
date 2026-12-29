import type { Picture } from "@/content/pictures";
import type { CaseStudy } from "@/lib/caseStudies";
import type { FeaturedCopy, Service } from "@/lib/services";

/**
 * Short landing pages, each built around ONE real search (from Google’s
 * suggestions), for people close to hiring. Every topic exists in English and
 * Spanish with its own URL; the two are linked as translations (hreflang).
 */

type LandingCopy = {
  /** Path of this language version, e.g. "/b2b-branding" or "/es/branding-para-empresas-b2b" */
  path: string;
  /** The search this page answers */
  keyword: string;
  title: string;
  description: string;
  headline: string;
  answer: string;
  /** Title of the list, when it is not "What I do" */
  pointsTitle?: string;
  points: string[];
  featured: FeaturedCopy;
  faq: { q: string; a: string }[];
};

export type Landing = {
  id:
    | "b2b-branding"
    | "brand-guidelines"
    | "branding-cost"
    | "ai-brand-guidelines"
    | "shopify-redesign"
    | "shopify-wholesale";
  service: Service["slug"];
  featured: CaseStudy["slug"];
  /** Real work at the top of the page */
  picture: Picture;
  /** Other cases, under the featured one */
  related: CaseStudy["slug"][];
  en: LandingCopy;
  es: LandingCopy;
};

export const landings: Landing[] = [
  {
    id: "b2b-branding",
    picture: "b2b",
    service: "brand-identity",
    featured: "xtendo-global",
    related: ["build", "elevate-local"],
    en: {
      path: "/b2b-branding",
      keyword: "B2B branding",
      title: "B2B Branding Designer | Sebastián Jara",
      description:
        "I design identity, brand manuals and templates for B2B companies, so sales, HR and marketing all look like the same brand. See the Xtendo Global case.",
      headline: "B2B branding: identity, manual and templates for all your teams.",
      answer:
        "In a B2B company, lots of teams make decks, proposals, webinars and emails. B2B branding sets how they should look, so clients recognize the same company everywhere. I design the identity, write the manual and make the templates each team uses.",
      points: [
        "A visual identity and brand manual written for non-designers.",
        "Templates for the pieces B2B teams use most: decks, case studies, ebooks, webinar posts.",
        "Landing pages and emails in HubSpot on the same system.",
        "An AI design system so the team produces faster.",
      ],
      featured: {
        title: "The brand system for Xtendo Global, a B2B company of 1,700+ people",
        start: "A new logo, a basic manual and every piece made from scratch.",
        contribution: "A 45-page manual, 15+ templates and the webinars in HubSpot.",
        result:
          "Other teams edit their own pieces in Canva, using templates that are already on brand.",
      },
      faq: [
        {
          q: "How is B2B branding different from B2C branding?",
          a: "In B2B, the brand mostly shows up in sales material, proposals and events, and the people making those pieces aren’t designers. So the templates and rules have to be easy to use.",
        },
        {
          q: "Do you work with B2B companies outside Argentina?",
          a: "Yes. I’ve worked remotely with companies in the US, Europe and Latin America, in English and Spanish.",
        },
        {
          q: "Can you also build our HubSpot landing pages?",
          a: "Yes. I design and build landing pages and emails in HubSpot on the same brand system.",
        },
      ],
    },
    es: {
      path: "/es/branding-para-empresas-b2b",
      keyword: "branding para empresas B2B",
      title: "Branding para empresas B2B | Sebastián Jara",
      description:
        "Diseño la identidad, el manual de marca y las plantillas de empresas B2B, para que ventas, RR. HH. y marketing se vean como una sola marca. Mirá el caso Xtendo.",
      headline:
        "Branding para empresas B2B: identidad, manual y plantillas para todos los equipos.",
      answer:
        "En una empresa B2B, muchos equipos hacen presentaciones, propuestas, webinars y emails. El branding B2B define cómo tienen que verse para que el cliente reconozca a la misma empresa en todos lados. Diseño la identidad, escribo el manual y armo las plantillas que usa cada equipo.",
      points: [
        "Una identidad visual y un manual de marca escrito para gente que no es diseñadora.",
        "Plantillas para lo que más usan los equipos B2B: presentaciones, casos de éxito, ebooks, posteos de webinars.",
        "Landing pages y emails en HubSpot con el mismo sistema.",
        "Un sistema de diseño con IA para que el equipo produzca más rápido.",
      ],
      featured: {
        title: "El sistema de marca de Xtendo Global, una empresa B2B de más de 1.700 personas",
        start: "Un logo nuevo, un manual básico y cada pieza hecha de cero.",
        contribution: "Un manual de 45 páginas, más de 15 plantillas y los webinars en HubSpot.",
        result:
          "Las otras áreas editan sus propias piezas en Canva, con plantillas que ya tienen la marca.",
      },
      faq: [
        {
          q: "¿En qué se diferencia el branding B2B del B2C?",
          a: "En B2B la marca aparece sobre todo en material de ventas, propuestas y eventos, y las piezas las hacen personas que no son diseñadoras. Por eso las plantillas y las reglas tienen que ser fáciles de usar.",
        },
        {
          q: "¿Trabajás con empresas B2B fuera de Argentina?",
          a: "Sí. Trabajé a distancia con empresas de Estados Unidos, Europa y Latinoamérica, en español e inglés.",
        },
        {
          q: "¿También podés armar nuestras landing pages en HubSpot?",
          a: "Sí. Diseño y armo landing pages y emails en HubSpot con el mismo sistema de marca.",
        },
      ],
    },
  },
  {
    id: "brand-guidelines",
    picture: "manual",
    service: "brand-identity",
    featured: "xtendo-global",
    related: ["elevate-local", "build"],
    en: {
      path: "/brand-guidelines-design",
      keyword: "brand guidelines designer",
      title: "Brand Guidelines Designer | Sebastián Jara",
      description:
        "I design brand guidelines with real examples and ready-to-use templates: logo, color, type, voice and photography. See a 45-page manual I made.",
      headline: "I design brand guidelines with real examples and templates.",
      answer:
        "Brand guidelines, or a brand manual, explain how to use the logo, colors, type, photos and tone of voice. I show each rule with a real example and include templates, so anyone on your team can make a piece without having to ask.",
      points: [
        "Logo: versions, safe area, minimum size and incorrect uses.",
        "Color and typography with exact values for screen and print.",
        "Voice and tone, photography, web and social media rules.",
        "Co-branding and sub-brands.",
        "Ready-to-use templates for the pieces your team makes most.",
      ],
      featured: {
        title: "The 45-page brand manual for Xtendo Global",
        start: "An agency had delivered the logo and a basic manual.",
        contribution:
          "I expanded it with the CEO: color, type, tone of voice, photography, web, social media and co-branding.",
        result:
          "Any team can look up how to use the brand. You can see several pages in the case study.",
      },
      faq: [
        {
          q: "What’s the difference between brand guidelines and a brand manual?",
          a: "They’re usually the same thing: the document with the rules for using the brand. Some companies call the short version guidelines and the full version a manual.",
        },
        {
          q: "Can you write guidelines for a logo we already have?",
          a: "Yes. At Xtendo an outside studio had made the logo; I defined the look around it and wrote the full manual.",
        },
        {
          q: "Do you include templates?",
          a: "Yes. The manual comes with templates for the pieces your team uses most, so the rules are easy to follow.",
        },
      ],
    },
    es: {
      path: "/es/manual-de-identidad-corporativa",
      keyword: "manual de identidad corporativa",
      title: "Diseño de manual de identidad corporativa | Sebastián Jara",
      description:
        "Diseño manuales de identidad corporativa con ejemplos y plantillas: logo, colores, tipografía, tono de voz y fotos. Mirá un manual de 45 páginas que hice.",
      headline: "Diseño manuales de identidad corporativa con ejemplos y plantillas.",
      answer:
        "El manual de identidad corporativa, o manual de marca, explica cómo usar el logo, los colores, la tipografía, las fotos y el tono de voz. Muestro cada regla con un ejemplo real e incluyo plantillas, para que cualquiera de tu equipo pueda hacer una pieza sin preguntar.",
      points: [
        "Logo: versiones, área de resguardo, tamaño mínimo y usos incorrectos.",
        "Colores y tipografía con valores exactos para pantalla e impresión.",
        "Tono de voz, fotografía, web y redes sociales.",
        "Co-branding y sub-marcas.",
        "Plantillas listas para las piezas que más hace tu equipo.",
      ],
      featured: {
        title: "El manual de marca de Xtendo Global, de 45 páginas",
        start: "Una agencia había entregado el logo y un manual básico.",
        contribution:
          "Lo amplié con el CEO: color, tipografía, tono de voz, fotos, web, redes y co-branding.",
        result:
          "Cualquier área puede consultar cómo se usa la marca. En el caso podés ver varias páginas.",
      },
      faq: [
        {
          q: "¿Cuál es la diferencia entre manual de identidad corporativa y manual de marca?",
          a: "Normalmente son lo mismo: el documento con las reglas para usar la marca. En algunos países se le dice manual de identidad corporativa y en otros manual de marca o brandbook.",
        },
        {
          q: "¿Podés hacer el manual de un logo que ya tenemos?",
          a: "Sí. En Xtendo el logo lo había hecho un estudio externo; yo definí la estética alrededor y escribí el manual completo.",
        },
        {
          q: "¿Incluye plantillas?",
          a: "Sí. El manual viene con plantillas para las piezas que más usa tu equipo, así las reglas son fáciles de seguir.",
        },
      ],
    },
  },
  {
    id: "ai-brand-guidelines",
    picture: "ai",
    service: "ai-design-workflows",
    featured: "xtendo-global",
    related: [],
    en: {
      path: "/ai-brand-guidelines",
      keyword: "AI brand guidelines",
      title: "AI Brand Guidelines for Your Team | Sebastián Jara",
      description:
        "I turn your brand manual into an AI design system with prompts and templates, so your team makes on-brand pieces with fewer corrections. See a real case.",
      headline: "I turn your brand guidelines into an AI design system.",
      answer:
        "I turn the rules in your manual into instructions AI can follow, and add prompts and templates. Your team uses it to make pieces that already follow the brand, with fewer rounds of changes.",
      points: [
        "An AI design system built on your guidelines and logos.",
        "Visual rules and ready-to-use prompts for your designers.",
        "Templates for pieces where AI isn’t the right tool.",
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
      path: "/es/manual-de-marca-con-ia",
      keyword: "manual de marca con IA",
      title: "Manual de marca con IA para tu equipo | Sebastián Jara",
      description:
        "Convierto tu manual de marca en un sistema de diseño con IA, con prompts y plantillas, para que tu equipo haga piezas con menos correcciones.",
      headline: "Convierto tu manual de marca en un sistema de diseño con IA.",
      answer:
        "Paso las reglas de tu manual a instrucciones que la IA puede seguir, y le sumo prompts y plantillas. Tu equipo lo usa para hacer piezas que ya respetan la marca, con menos rondas de cambios.",
      points: [
        "Un sistema de diseño con IA armado sobre tu manual y tus logos.",
        "Reglas visuales y prompts listos para tus diseñadores.",
        "Plantillas para las piezas donde la IA no es la herramienta indicada.",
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
    id: "branding-cost",
    picture: "logos",
    service: "brand-identity",
    featured: "elevate-local",
    related: ["build", "paw-royalty"],
    en: {
      path: "/brand-identity-cost",
      keyword: "brand identity cost",
      title: "How Much Does a Brand Identity Cost? | Sebastián Jara",
      description:
        "My real prices: brand identity from USD 600, Shopify store or website from USD 900, complete brand from USD 4,500. What each one includes and what changes it.",
      headline: "How much a brand identity costs, and what changes the price.",
      answer:
        "My brand identities start at USD 600: logo, colors, type, a short manual and 5 social media templates, in 2 to 4 weeks. A website or Shopify store starts at USD 900. The complete brand, with store and emails, starts at USD 4,500. You get the final price in writing before we start.",
      pointsTitle: "What changes the price",
      points: [
        "Where you start: from zero, or with a logo we can keep.",
        "The manual: a few pages for a small team, or a long one that several departments will use.",
        "How many pieces you need: templates, decks, packaging, a video.",
        "The store: the size of the catalog, and whether it needs subscriptions, a quiz or wholesale prices.",
        "The packaging: the number of products and the proofs with the printer or factory.",
      ],
      featured: {
        title: "Elevate Local’s identity, from zero",
        start: "One person opening an agency, with no brand yet.",
        contribution:
          "A logo in four versions, colors, a typeface, a usage guide and a video, all done remotely.",
        result: "The agency has a brand ready for its website, decks and ads.",
      },
      faq: [
        {
          q: "Why do quotes for the same thing vary so much?",
          a: "Because they rarely include the same things. Before comparing, check whether the price covers the manual, the final files, the templates and the revision rounds.",
        },
        {
          q: "Can I start small and add the rest later?",
          a: "Yes. You can start with the identity and leave the store, the emails or the packaging for a second stage, each with its own price.",
        },
        {
          q: "How much does a Shopify store cost?",
          a: "From USD 900, in 3 to 5 weeks and with 3 revision rounds. Shopify’s monthly plan is separate, and you pay it directly to Shopify.",
        },
        {
          q: "How do I pay?",
          a: "In US dollars: 50% to start and 50% on delivery, with a signed contract.",
        },
      ],
    },
    es: {
      path: "/es/cuanto-cuesta-una-identidad-de-marca",
      keyword: "cuánto cuesta una identidad de marca",
      title: "¿Cuánto cuesta una identidad de marca? | Sebastián Jara",
      description:
        "Mis precios reales: identidad de marca desde USD 600, web o tienda Shopify desde USD 900 y marca completa desde USD 4.500. Qué incluye cada una y qué la cambia.",
      headline: "Cuánto cuesta una identidad de marca y de qué depende.",
      answer:
        "Mis identidades arrancan en USD 600: logo, colores, tipografías, un manual corto y 5 plantillas para redes, en 2 a 4 semanas. Una web o tienda Shopify arranca en USD 900. La marca completa, con tienda y emails, en USD 4.500. El precio final te lo paso por escrito antes de empezar.",
      pointsTitle: "De qué depende el precio",
      points: [
        "De dónde partís: de cero, o con un logo que podemos conservar.",
        "El manual: unas pocas páginas para un equipo chico, o uno largo que van a usar varias áreas.",
        "Cuántas piezas necesitás: plantillas, presentaciones, packaging, un video.",
        "La tienda: el tamaño del catálogo, y si lleva suscripción, un quiz o precios mayoristas.",
        "El packaging: la cantidad de productos y las pruebas con la imprenta o la fábrica.",
      ],
      featured: {
        title: "La identidad de Elevate Local, desde cero",
        start: "Una persona abriendo su agencia, todavía sin marca.",
        contribution:
          "El logo en cuatro versiones, los colores, la tipografía, una guía de uso y un video, todo a distancia.",
        result: "La agencia tiene su marca lista para la web, las presentaciones y los anuncios.",
      },
      faq: [
        {
          q: "¿Por qué hay presupuestos tan distintos para lo mismo?",
          a: "Porque casi nunca incluyen lo mismo. Antes de comparar, fijate si el precio cubre el manual, los archivos finales, las plantillas y las rondas de cambios.",
        },
        {
          q: "¿Puedo empezar con poco y sumar el resto después?",
          a: "Sí. Podés empezar por la identidad y dejar la tienda, los emails o el packaging para una segunda etapa, cada uno con su precio.",
        },
        {
          q: "¿Cuánto cuesta una tienda en Shopify?",
          a: "Desde USD 900, en 3 a 5 semanas y con 3 rondas de cambios. El plan mensual de Shopify va aparte y se lo pagás directo a Shopify.",
        },
        {
          q: "¿Cómo se paga?",
          a: "En dólares: 50% para empezar y 50% al entregar, con contrato firmado.",
        },
      ],
    },
  },
  {
    id: "shopify-redesign",
    picture: "redesign",
    service: "shopify-stores",
    featured: "folkways",
    related: ["paw-royalty", "b-way"],
    en: {
      path: "/shopify-store-redesign",
      keyword: "Shopify store redesign",
      title: "Shopify Store Redesign, With Fewer Apps | Sebastián Jara",
      description:
        "I redesign Shopify stores and replace apps with sections your team can edit. See how I rebuilt Folkways, a wine store with 2,000+ products. From USD 900.",
      headline: "I redesign your Shopify store and leave it with fewer apps.",
      answer:
        "It’s time for a redesign when every feature depends on another app, when your team can’t edit a page without help, or when product pages don’t answer what shoppers want to know. I review what you have, keep what works and code the rest as sections you can edit in Shopify.",
      points: [
        "A review of your apps: which ones the store can do on its own and which are worth keeping.",
        "New design for the home, collections, product page and cart, on phones first.",
        "Sections coded in Liquid that your team edits in Shopify.",
        "Product pages that show their details on their own, entered once per product.",
        "If your brand already works, I leave it as it is.",
      ],
      featured: {
        title: "Folkways, a wine store with 2,000+ products",
        start: "The cart, upsell and pop-ups relied on separate apps.",
        contribution:
          "I rebuilt the store with its own sections, redesigned the product page and rebuilt the emails in HubSpot.",
        result: "Fewer apps, and every wine shows its grape, country and region.",
      },
      faq: [
        {
          q: "Do I have to change my brand?",
          a: "No. Folkways already had an established identity, so I kept it and worked on how the store runs. If your brand needs work too, we can do both.",
        },
        {
          q: "Which apps can I drop?",
          a: "It depends on the store. At Folkways it was the cart, the upsell and the pop-ups. Before we start I tell you which ones are worth replacing and which aren’t.",
        },
        {
          q: "What happens with a very large catalog?",
          a: "Pages aren’t laid out one by one. Your team fills in the details of each product once, and the design shows them. That is how Folkways handles 2,000+ products.",
        },
        {
          q: "How much does it cost and how long does it take?",
          a: "It starts at USD 900 and takes 3 to 5 weeks, with 3 revision rounds. The final price and date depend on the store, and go in writing before we start.",
        },
      ],
    },
    es: {
      path: "/es/rediseno-tienda-shopify",
      keyword: "rediseño de tienda Shopify",
      title: "Rediseño de tienda Shopify con menos apps | Sebastián Jara",
      description:
        "Rediseño tiendas Shopify y cambio apps por secciones que tu equipo puede editar. Mirá cómo rehíce Folkways, con más de 2.000 productos. Desde USD 900.",
      headline: "Rediseño tu tienda Shopify y la dejo con menos apps.",
      answer:
        "Conviene rediseñar cuando cada función depende de otra app, cuando tu equipo no puede editar una página sin ayuda o cuando la página de producto no responde lo que la gente quiere saber. Reviso lo que tenés, dejo lo que funciona y programo el resto como secciones que se editan en Shopify.",
      points: [
        "Revisión de tus apps: cuáles puede reemplazar la tienda y cuáles conviene dejar.",
        "Diseño nuevo de la home, las colecciones, la página de producto y el carrito, primero en el celular.",
        "Secciones programadas en Liquid que tu equipo edita desde Shopify.",
        "Páginas de producto que muestran sus datos solas, cargados una vez por producto.",
        "Si tu marca ya funciona, la dejo como está.",
      ],
      featured: {
        title: "Folkways, una tienda de vinos con más de 2.000 productos",
        start: "El carrito, el upsell y los pop-ups dependían de apps separadas.",
        contribution:
          "Rehíce la tienda con secciones propias, rediseñé la página de producto y rearmé los emails en HubSpot.",
        result: "Menos apps, y cada vino muestra su uva, país y región.",
      },
      faq: [
        {
          q: "¿Tengo que cambiar mi marca?",
          a: "No. Folkways ya tenía una identidad armada, así que la conservé y trabajé en cómo funcionaba la tienda. Si tu marca también necesita cambios, podemos hacer las dos cosas.",
        },
        {
          q: "¿Qué apps puedo sacar?",
          a: "Depende de la tienda. En Folkways fueron el carrito, el upsell y los pop-ups. Antes de empezar te digo cuáles conviene reemplazar y cuáles no.",
        },
        {
          q: "¿Qué pasa si tengo un catálogo muy grande?",
          a: "Las páginas no se arman una por una. Tu equipo carga los datos de cada producto una sola vez y el diseño los muestra. Así funciona Folkways, con más de 2.000 productos.",
        },
        {
          q: "¿Cuánto cuesta y cuánto tarda?",
          a: "Arranca en USD 900 y lleva de 3 a 5 semanas, con 3 rondas de cambios. El precio y la fecha finales dependen de la tienda, y van por escrito antes de empezar.",
        },
      ],
    },
  },
  {
    id: "shopify-wholesale",
    picture: "wholesale",
    service: "shopify-stores",
    featured: "paw-royalty",
    related: ["folkways", "b-way"],
    en: {
      path: "/shopify-wholesale-store",
      keyword: "Shopify wholesale store",
      title: "Shopify Wholesale & B2B Store Designer | Sebastián Jara",
      description:
        "Sell to retailers and shoppers from one Shopify store. I design and code the wholesale section: prices by account, quantity discounts and quick ordering.",
      headline: "Sell wholesale and retail from the same Shopify store.",
      answer:
        "You don’t need a second store to sell wholesale on Shopify. Retailers sign in to their account and see their own prices, and everyone else shops as usual. I design and code that section so it looks like your brand and placing an order is quick.",
      points: [
        "Wholesale prices that only the retailers you approve can see.",
        "Prices by quantity, in view before they order.",
        "A quick order list, to add several products without opening each page.",
        "The same design as the rest of the store, in sections your team can edit.",
        "Advice on what your Shopify plan already includes and what needs custom code.",
      ],
      featured: {
        title: "Paw Royalty sells to pet owners and retailers from one store",
        start: "Retailers had nowhere to place their orders.",
        contribution:
          "I designed and coded a section with wholesale prices, a price guide by quantity and an order list.",
        result: "Each retailer signs in and orders from the same store as everyone else.",
      },
      faq: [
        {
          q: "Do I need Shopify Plus to sell wholesale?",
          a: "Not anymore. Since April 2026, the Basic, Grow and Advanced plans include Shopify’s B2B features: company profiles, up to three catalogs with their own prices, and volume discounts. Plus is for those who need unlimited catalogs, deposits or partial payments.",
        },
        {
          q: "Then what do I need a designer for?",
          a: "Shopify handles the prices and the accounts. The design makes the section look like your brand, explains the discounts and lets a retailer order in a few steps.",
        },
        {
          q: "How did you do it at Paw Royalty?",
          a: "I marked retailers’ accounts with a tag. Whoever has it sees wholesale prices, a price guide by quantity and a list to order from. I built it in 2025, before those features came to every plan. Today I’d compare both options with you first.",
        },
        {
          q: "How much does it cost?",
          a: "A Shopify store starts at USD 900. The wholesale section depends on how many price levels and products you have, and the final price goes in writing before we start.",
        },
      ],
    },
    es: {
      path: "/es/tienda-shopify-mayorista",
      keyword: "tienda Shopify mayorista",
      title: "Tienda Shopify mayorista y B2B | Sebastián Jara",
      description:
        "Vendé a comercios y al público desde una sola tienda Shopify. Diseño y programo la sección mayorista: precios por cuenta, por cantidad y pedido rápido.",
      headline: "Vendé por mayor y por menor desde la misma tienda Shopify.",
      answer:
        "Para vender por mayor en Shopify no necesitás otra tienda. Los comercios entran con su cuenta y ven sus precios, y el resto compra como siempre. Diseño y programo esa sección para que se vea como tu marca y hacer un pedido sea rápido.",
      points: [
        "Precios mayoristas que solo ven los comercios que apruebes.",
        "Precios por cantidad, a la vista antes de pedir.",
        "Una lista de pedido rápido, para sumar varios productos sin abrir cada página.",
        "El mismo diseño que el resto de la tienda, en secciones que tu equipo puede editar.",
        "Te digo qué incluye tu plan de Shopify y qué hay que programar.",
      ],
      featured: {
        title: "Paw Royalty vende al público y a comercios desde una sola tienda",
        start: "Los comercios no tenían dónde hacer sus pedidos.",
        contribution:
          "Diseñé y programé una sección con precios mayoristas, una guía de precios por cantidad y una lista de pedido.",
        result: "Cada comercio entra con su cuenta y pide en la misma tienda que el resto.",
      },
      faq: [
        {
          q: "¿Necesito Shopify Plus para vender por mayor?",
          a: "Ya no. Desde abril de 2026, los planes Basic, Grow y Advanced incluyen las funciones B2B de Shopify: perfiles de empresa, hasta tres catálogos con precios propios y descuentos por volumen. Plus queda para quien necesita catálogos ilimitados, señas o pagos parciales.",
        },
        {
          q: "¿Entonces para qué necesito un diseñador?",
          a: "Shopify resuelve los precios y las cuentas. El diseño hace que la sección se vea como tu marca, que se entiendan los descuentos y que un comercio pueda pedir en pocos pasos.",
        },
        {
          q: "¿Cómo lo hiciste en Paw Royalty?",
          a: "Marqué las cuentas de los comercios con un tag. Quien lo tiene ve los precios mayoristas, una guía por cantidad y una lista para pedir. Lo armé en 2025, antes de que esas funciones llegaran a todos los planes. Hoy primero compararía con vos las dos opciones.",
        },
        {
          q: "¿Cuánto cuesta?",
          a: "Una tienda Shopify arranca en USD 900. La sección mayorista depende de cuántos niveles de precio y productos tengas, y el precio final va por escrito antes de empezar.",
        },
      ],
    },
  },
];

export const landingByPath = (path: string) =>
  landings.find((l) => l.en.path === path || l.es.path === path);
