/**
 * Native i18n dictionary for the home page. No external APIs.
 * Spanish keeps the industry terms people actually use in English
 * (landing page, email, Shopify, brand manager, etc.).
 */

export type Lang = "en" | "es";

export const dictionary = {
  en: {
    nav: {
      main: "Main",
      work: "Work",
      services: "Services",
      about: "About",
      contact: "Contact",
      cta: "Let's talk",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      langLabel: "Language",
      themeLabel: "Background",
      light: "Light",
      dark: "Dark",
    },
    cta: "Tell me about your project",
    hero: {
      who: "Sebastián Jara · Brand designer in Buenos Aires",
      headline: "I design your brand's identity and the website that sells it.",
      lead: "Logo, brand manual, landing page or Shopify store, and emails. One person from the idea to launch, with no hand-offs.",
      call: "or ask for a 20-minute call",
      proof:
        "Today I lead the brand at Xtendo Global, a company of 1,700+ people in 16 countries. I have worked with brands in the US, Europe and Argentina.",
      portraitAlt: "Portrait of Sebastián Jara",
    },
    band: ["Branding", "Web design", "AI automations"],
    works: {
      heading: "Work",
      intro: "Each case tells the problem, what I did and the result.",
      items: {
        "xtendo-global": {
          disciplines: "Brand system · HubSpot · AI",
          headline: "I built the brand system for a company of 1,700+ people",
        },
        build: {
          disciplines: "Identity · Logo · Sales deck",
          headline:
            "I redesigned Build’s brand so clients see its creative side, not just the construction",
        },
        "paw-royalty": {
          disciplines: "Branding · Shopify · HubSpot",
          headline: "Starting from a logo, I built Paw Royalty’s full identity and online store",
        },
        folkways: {
          disciplines: "Shopify · Liquid · HubSpot",
          headline: "I moved a wine store with 2,000+ products to a simpler Shopify",
        },
        "b-way": {
          disciplines: "Packaging · Team lead · Events",
          headline: "I put order into B-WAY’s brand and ended up as its Brand Manager",
        },
        "elevate-local": {
          disciplines: "Identity · Guidelines · Motion",
          headline: "I designed a marketing agency’s identity from scratch",
        },
      },
    },
    packages: {
      heading: "What you can hire, and where prices start.",
      intro:
        "Reference prices so you know where each project starts. The final number depends on what you need, and you get it in writing before we start.",
      from: "From",
      relatedCase: "Related case:",
      note: "Prices in US dollars. 50% to start and 50% on delivery, with a signed contract.",
      detail: "More detail:",
      detailLinks: {
        "brand-identity": "Identity",
        "shopify-stores": "Shopify stores",
        "landing-pages-email": "Landing pages & email",
        "ai-design-workflows": "AI for teams",
      },
      items: {
        identity: {
          title: "Brand identity",
          tag: "",
          price: "USD 600",
          desc: "For a brand that is starting out or needs to look professional.",
          includes: [
            "Logo and its versions",
            "Colors and typefaces",
            "Short brand manual",
            "5 social media templates",
          ],
          time: "Delivered in 2 to 4 weeks",
          revisions: "2 rounds of revisions",
          ask: "I want my identity",
        },
        website: {
          title: "Website",
          tag: "Best seller",
          price: "USD 900",
          desc: "For a brand that already has an identity and needs to sell online.",
          includes: [
            "Landing page or Shopify store",
            "Designed for mobile first",
            "Working form or cart",
            "Basic SEO so Google finds it",
          ],
          time: "Delivered in 3 to 5 weeks",
          revisions: "3 rounds of revisions",
          ask: "I want my website",
        },
        complete: {
          title: "Complete brand",
          tag: "",
          price: "USD 4,500",
          desc: "Everything in one, turnkey, with support after launch.",
          includes: [
            "Strategy and full identity",
            "Extended manual and templates",
            "Custom Shopify store",
            "Welcome and cart emails in HubSpot",
            "3 months of pieces and support",
          ],
          time: "Delivered in 8 to 10 weeks",
          revisions: "3 rounds of revisions per stage",
          ask: "I want the complete brand",
        },
      },
    },
    process: {
      heading: "How I work.",
      intro:
        "Everything is in writing before we start: what gets delivered, when, and what it costs.",
      steps: [
        {
          title: "First contact",
          text: "Through the form, by email or on a 20-minute call.",
        },
        {
          title: "Brief",
          text: "You tell me the goal, audience, references and timing. If needed, I send you a short questionnaire.",
        },
        {
          title: "Written proposal",
          text: "What it includes, what it costs and the delivery date.",
        },
        {
          title: "Signed contract",
          text: "Deliverables, dates and revision rounds agreed. 50% to start.",
        },
        {
          title: "Delivered on time",
          text: "What we agreed, ready to use. The other 50% on delivery.",
        },
      ],
    },
    about: {
      heading: "I'm Sebastián. I design brands and I build them too.",
      bio: "I studied graphic and multimedia design at UADE. Today I lead brand and design at Xtendo Global, a B2B company with 1,700+ people in 16 countries, and I take freelance brand and e‑commerce projects.",
      background: "My background on LinkedIn",
      cv: "Download CV",
    },
    faq: {
      heading: "Questions",
      items: [
        {
          q: "Does it work if I only have an idea, or just a logo?",
          a: "Yes. Paw Royalty came with a logo, colors and type, and I built the identity and the store from there. Elevate Local started from zero.",
        },
        {
          q: "Why do prices say “from”?",
          a: "Because every brand needs something different. “From” is the floor of the package; after our call you get the final price in writing, before we start.",
        },
        {
          q: "How do payments work?",
          a: "In US dollars: 50% to start and 50% on delivery, with a signed contract. I work with clients in any country.",
        },
        {
          q: "How many revisions are included?",
          a: "Identity: 2 rounds. Website: 3. Complete brand: 3 per stage. They are written into the contract; if you need more, we agree on it first.",
        },
        {
          q: "Do you work remotely, and in which languages?",
          a: "Yes, fully remote from Buenos Aires (GMT-3), in Spanish and English (C1, Cambridge CAE).",
        },
        {
          q: "How do you use AI?",
          a: "As a tool to get there faster: the ideas and decisions are mine. At Xtendo, the whole webinar workflow went from 3 or 4 days to 1.",
        },
      ],
    },
    contact: {
      heading: "Tell me about your project.",
      body: "Five details and I'll reply with how I'd approach it. If you'd rather talk, say so in the message and we'll set up 20 minutes.",
      direct: "Prefer to write directly?",
      recruiters: "Hiring for a full-time role?",
      cv: "Download my CV",
    },
    form: {
      name: "Name",
      email: "Email",
      need: "What you need",
      needPlaceholder: "Choose an option",
      needs: {
        identity: "Brand identity",
        website: "Website or store",
        complete: "Complete brand",
        other: "Something else",
      },
      budget: "Budget",
      budgetPlaceholder: "Choose a range",
      budgets: [
        "USD 600 to 1,000",
        "USD 1,000 to 3,000",
        "USD 3,000 to 6,000",
        "Over USD 6,000",
        "Not sure yet",
      ],
      message: "What your brand does and when you need it (optional)",
      submit: "Prepare the email",
      note: "Your email app opens with the message ready, and you send it from there. I only use your details to answer you.",
      errorName: "Your name is missing.",
      errorEmail: "Check the email, it looks incomplete.",
      subject: "Project inquiry from your portfolio",
      readyTitle: "Your message is ready. Now send it.",
      readyBody:
        "Your email app should have opened with everything filled in. If it didn't, copy the message and send it to",
      copy: "Copy the message",
      copied: "Copied",
    },
    footer: {
      services: "Services",
      topics: "Topics",
      legal: "Sebastián Jara. Buenos Aires, Argentina.",
    },
    /* Not on the home: kept in both languages for the About page */
    experience: [
      {
        role: "Brand & Design Strategy Lead",
        company: "Xtendo Global, remote",
        period: "Aug 2026 - Present",
        highlights: [
          "Took over the company-wide rebrand halfway through and worked with the CEO on the logo decisions and messaging. B2B BPO and CX company, 1,700+ people, 16 countries.",
          "Wrote and designed the 45-page brand manual and a library of 15+ templates.",
          "Design and build the webinar landing pages and emails in HubSpot. With AI, the whole webinar workflow now takes 1 day instead of 3 or 4.",
          "Lead and train a team of 2 designers, including how to work with AI.",
        ],
      },
      {
        role: "Brand & E-commerce Designer",
        company: "Freelance, remote",
        period: "Oct 2025 - Present",
        highlights: [
          "Brand identity, UI/UX and Shopify stores for clients in the US and Argentina.",
          "Landing pages for paid social campaigns, built with AI-assisted development.",
        ],
      },
      {
        role: "Brand Manager",
        company: "B-WAY, Buenos Aires (hybrid)",
        period: "Aug 2024 - Dec 2025",
        highlights: [
          "Led a 5-person marketing team: campaigns, content, paid media and launches.",
          "Ran the Shopify stores and paid media for the US, Brazil and Argentina.",
          "Designed and organized the stands for Barber Week Buenos Aires and Brazil, and trained the brand educators.",
        ],
      },
      {
        role: "Product & Packaging Designer",
        company: "B-WAY, Buenos Aires",
        period: "Nov 2023 - Aug 2024",
        highlights: [
          "Designed the packaging for the full product line and coordinated production with the factory in China.",
          "Made the e-commerce visuals and social media assets. Promoted to Brand Manager after 9 months.",
        ],
      },
      {
        role: "Graphic Designer",
        company: "Freelance, remote",
        period: "2022 - 2023",
        highlights: [
          "Brand identities, social media content and web design for clients in different industries.",
        ],
      },
    ],
    credentials: [
      {
        title: "Bachelor's Degree in Graphic Design",
        institution: "UADE (Universidad Argentina de la Empresa)",
        period: "2019 - 2024",
      },
      {
        title: "Bachelor's Degree in Multimedia & Interaction Design",
        institution: "UADE (Universidad Argentina de la Empresa)",
        period: "2020 - 2024",
      },
      {
        title: "Foundations of Digital Marketing & E-commerce",
        institution: "Google, professional certificate",
        period: "2025",
      },
      {
        title: "OPI 2.0, public speaking",
        institution: "Franco Pisso",
        period: "In progress",
      },
      {
        title: "CAE, Certificate in Advanced English (C1)",
        institution: "Cambridge",
        period: "2018",
      },
    ],
  },

  es: {
    nav: {
      main: "Principal",
      work: "Trabajos",
      services: "Servicios",
      about: "Sobre mí",
      contact: "Contacto",
      cta: "Hablemos",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      langLabel: "Idioma",
      themeLabel: "Fondo",
      light: "Claro",
      dark: "Oscuro",
    },
    cta: "Contame tu proyecto",
    hero: {
      who: "Sebastián Jara · Diseñador de marca en Buenos Aires",
      headline: "Diseño la identidad de tu marca y la web que la vende.",
      lead: "Logo, manual, landing o tienda Shopify y emails. Una sola persona de la idea a la publicación, sin pasar el trabajo de mano en mano.",
      call: "o pedime una llamada de 20 minutos",
      proof:
        "Hoy lidero la marca de Xtendo Global, una empresa de más de 1.700 personas en 16 países. Trabajé con marcas de Estados Unidos, Europa y Argentina.",
      portraitAlt: "Retrato de Sebastián Jara",
    },
    band: ["Branding", "Diseño web", "AI automations"],
    works: {
      heading: "Trabajos",
      intro: "Cada caso cuenta el problema, lo que hice y el resultado.",
      items: {
        "xtendo-global": {
          disciplines: "Sistema de marca · HubSpot · IA",
          headline: "Armé el sistema de marca de una empresa de más de 1.700 personas",
        },
        build: {
          disciplines: "Identidad · Logo · Presentación",
          headline: "Rediseñé la marca de Build para que se vea su lado creativo, no solo la obra",
        },
        "paw-royalty": {
          disciplines: "Branding · Shopify · HubSpot",
          headline: "Con un logo construí la identidad y el e‑commerce completo de Paw Royalty",
        },
        folkways: {
          disciplines: "Shopify · Liquid · HubSpot",
          headline: "Llevé una tienda de vinos con más de 2.000 productos a un Shopify más simple",
        },
        "b-way": {
          disciplines: "Packaging · Liderazgo · Eventos",
          headline: "Ordené la marca de B-WAY y terminé como su Brand Manager",
        },
        "elevate-local": {
          disciplines: "Identidad · Manual · Motion",
          headline: "Diseñé desde cero la identidad de una agencia de marketing",
        },
      },
    },
    packages: {
      heading: "Qué podés contratar y desde cuánto.",
      intro:
        "Precios de referencia para que sepas por dónde arranca cada proyecto. El número final depende de lo que necesites, y te lo paso por escrito antes de empezar.",
      from: "Desde",
      relatedCase: "Caso relacionado:",
      note: "Precios en dólares. 50% para empezar y 50% al entregar, con contrato firmado.",
      detail: "Más detalle:",
      detailLinks: {
        "brand-identity": "Identidad",
        "shopify-stores": "Tiendas Shopify",
        "landing-pages-email": "Landings y emails",
        "ai-design-workflows": "IA para equipos",
      },
      items: {
        identity: {
          title: "Identidad de marca",
          tag: "",
          price: "USD 600",
          desc: "Para una marca que arranca o que necesita verse profesional.",
          includes: [
            "Logo y sus versiones",
            "Colores y tipografías",
            "Manual de marca corto",
            "5 plantillas para redes",
          ],
          time: "Entrega en 2 a 4 semanas",
          revisions: "2 rondas de cambios",
          ask: "Quiero mi identidad",
        },
        website: {
          title: "Web",
          tag: "Más vendido",
          price: "USD 900",
          desc: "Para una marca que ya tiene identidad y necesita vender online.",
          includes: [
            "Landing o tienda Shopify",
            "Pensada primero para el celular",
            "Formulario o carrito funcionando",
            "SEO básico para que Google la encuentre",
          ],
          time: "Entrega en 3 a 5 semanas",
          revisions: "3 rondas de cambios",
          ask: "Quiero mi web",
        },
        complete: {
          title: "Marca completa",
          tag: "",
          price: "USD 4.500",
          desc: "Todo en uno, llave en mano, con acompañamiento después del lanzamiento.",
          includes: [
            "Estrategia e identidad completa",
            "Manual extendido y plantillas",
            "Tienda Shopify a medida",
            "Emails de bienvenida y carrito en HubSpot",
            "3 meses de piezas y soporte",
          ],
          time: "Entrega en 8 a 10 semanas",
          revisions: "3 rondas de cambios por etapa",
          ask: "Quiero la marca completa",
        },
      },
    },
    process: {
      heading: "Cómo trabajo.",
      intro:
        "Todo queda por escrito antes de empezar: qué se entrega, en qué fecha y cuánto cuesta.",
      steps: [
        {
          title: "Primer contacto",
          text: "Por el formulario, por email o en una charla de 20 minutos.",
        },
        {
          title: "Brief",
          text: "Me contás objetivo, público, referencias y plazos. Si hace falta, te paso un cuestionario.",
        },
        {
          title: "Propuesta por escrito",
          text: "Qué incluye, cuánto sale y la fecha de entrega.",
        },
        {
          title: "Contrato firmado",
          text: "Entregables, fechas y rondas de cambios pactados. 50% para empezar.",
        },
        {
          title: "Entrega en fecha",
          text: "Lo pactado, listo para usar. 50% restante al entregar.",
        },
      ],
    },
    about: {
      heading: "Soy Sebastián. Diseño marcas y también las construyo.",
      bio: "Estudié diseño gráfico y multimedial en UADE. Hoy lidero marca y diseño en Xtendo Global, una empresa B2B con más de 1.700 personas en 16 países, y tomo proyectos freelance de marca y e‑commerce.",
      background: "Mi trayectoria en LinkedIn",
      cv: "Descargar CV",
    },
    faq: {
      heading: "Preguntas frecuentes",
      items: [
        {
          q: "¿Sirve si solo tengo una idea, o un logo suelto?",
          a: "Sí. Paw Royalty llegó con logo, colores y tipografía, y armé la identidad y la tienda a partir de eso. Elevate Local arrancó de cero.",
        },
        {
          q: "¿Por qué los precios dicen “desde”?",
          a: "Porque cada marca necesita algo distinto. El “desde” es el piso del paquete; después de la charla te paso el precio final por escrito, antes de empezar.",
        },
        {
          q: "¿Cómo se paga?",
          a: "En dólares: 50% para empezar y 50% al entregar, con contrato firmado. Trabajo con clientes de cualquier país.",
        },
        {
          q: "¿Cuántos cambios incluye?",
          a: "Identidad: 2 rondas. Web: 3. Marca completa: 3 por etapa. Quedan escritas en el contrato; si hace falta más, lo hablamos antes.",
        },
        {
          q: "¿Trabajás a distancia? ¿En qué idiomas?",
          a: "Sí, 100% remoto desde Buenos Aires (GMT-3), en español e inglés (C1, Cambridge CAE).",
        },
        {
          q: "¿Cómo usás la IA?",
          a: "Como herramienta para llegar más rápido: la idea y las decisiones son mías. En Xtendo, todo el flujo de un webinar pasó de 3 o 4 días a 1.",
        },
      ],
    },
    contact: {
      heading: "Contame tu proyecto.",
      body: "Cinco datos y te respondo con cómo lo encararía. Si preferís hablar, decímelo en el mensaje y coordinamos 20 minutos.",
      direct: "¿Preferís escribir directo?",
      recruiters: "¿Buscás a alguien para un puesto fijo?",
      cv: "Descargá mi CV",
    },
    form: {
      name: "Nombre",
      email: "Email",
      need: "Qué necesitás",
      needPlaceholder: "Elegí una opción",
      needs: {
        identity: "Identidad de marca",
        website: "Web o tienda",
        complete: "Marca completa",
        other: "Otra cosa",
      },
      budget: "Presupuesto",
      budgetPlaceholder: "Elegí un rango",
      budgets: [
        "USD 600 a 1.000",
        "USD 1.000 a 3.000",
        "USD 3.000 a 6.000",
        "Más de USD 6.000",
        "Todavía no sé",
      ],
      message: "Qué hace tu marca y para cuándo lo necesitás (opcional)",
      submit: "Preparar el email",
      note: "Se abre tu correo con el mensaje listo y lo enviás desde ahí. Uso tus datos solo para contestarte.",
      errorName: "Falta tu nombre.",
      errorEmail: "Revisá el email, parece incompleto.",
      subject: "Consulta por un proyecto desde tu portfolio",
      readyTitle: "Tu mensaje está listo. Falta enviarlo.",
      readyBody:
        "Se tendría que haber abierto tu correo con todo completo. Si no se abrió, copiá el mensaje y mandalo a",
      copy: "Copiar el mensaje",
      copied: "Copiado",
    },
    footer: {
      services: "Servicios",
      topics: "Temas",
      legal: "Sebastián Jara. Buenos Aires, Argentina.",
    },
    /* Not on the home: kept in both languages for the About page */
    experience: [
      {
        role: "Brand & Design Strategy Lead",
        company: "Xtendo Global, remoto",
        period: "Ago 2026 - Actualidad",
        highlights: [
          "Tomé el rebranding de la empresa a mitad de camino y trabajé con el CEO en las decisiones del logo y el mensaje. Empresa B2B de BPO y CX, más de 1.700 personas, 16 países.",
          "Escribí y diseñé el manual de marca de 45 páginas y una biblioteca de más de 15 plantillas.",
          "Diseño y armo en HubSpot las landing pages y los emails de los webinars. Con IA, todo el flujo de un webinar ahora lleva 1 día en lugar de 3 o 4.",
          "Lidero y capacito a un equipo de 2 diseñadores, también en cómo trabajar con IA.",
        ],
      },
      {
        role: "Brand & E-commerce Designer",
        company: "Freelance, remoto",
        period: "Oct 2025 - Actualidad",
        highlights: [
          "Identidad de marca, UI/UX y tiendas en Shopify para clientes de Estados Unidos y Argentina.",
          "Landing pages para campañas pagas en redes, armadas con desarrollo asistido por IA.",
        ],
      },
      {
        role: "Brand Manager",
        company: "B-WAY, Buenos Aires (híbrido)",
        period: "Ago 2024 - Dic 2025",
        highlights: [
          "Lideré un equipo de marketing de 5 personas: campañas, contenido, pauta y lanzamientos.",
          "Manejé las tiendas en Shopify y la pauta para Estados Unidos, Brasil y Argentina.",
          "Diseñé y organicé los stands de Barber Week Buenos Aires y Brasil, y capacité a los educadores de la marca.",
        ],
      },
      {
        role: "Diseñador de producto y packaging",
        company: "B-WAY, Buenos Aires",
        period: "Nov 2023 - Ago 2024",
        highlights: [
          "Diseñé el packaging de toda la línea de productos y coordiné la producción con la fábrica en China.",
          "Hice las piezas para el e-commerce y las redes. A los 9 meses me ascendieron a Brand Manager.",
        ],
      },
      {
        role: "Diseñador gráfico",
        company: "Freelance, remoto",
        period: "2022 - 2023",
        highlights: [
          "Identidades de marca, contenido para redes y diseño web para clientes de distintos rubros.",
        ],
      },
    ],
    credentials: [
      {
        title: "Licenciatura en Diseño Gráfico",
        institution: "UADE (Universidad Argentina de la Empresa)",
        period: "2019 - 2024",
      },
      {
        title: "Licenciatura en Diseño Multimedial y de Interacción",
        institution: "UADE (Universidad Argentina de la Empresa)",
        period: "2020 - 2024",
      },
      {
        title: "Fundamentos de Marketing Digital y E-commerce",
        institution: "Google, certificado profesional",
        period: "2025",
      },
      {
        title: "OPI 2.0, oratoria",
        institution: "Franco Pisso",
        period: "En curso",
      },
      {
        title: "CAE, Certificate in Advanced English (C1)",
        institution: "Cambridge",
        period: "2018",
      },
    ],
  },
};

export type Dict = (typeof dictionary)["en"];
