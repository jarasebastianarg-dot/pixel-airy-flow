import type { CaseStudy } from "@/lib/caseStudies";
import type { FeaturedCopy, Service } from "@/lib/services";

/**
 * Short landing pages, each built around ONE real search (from Google's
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
  points: string[];
  featured: FeaturedCopy;
  faq: { q: string; a: string }[];
};

export type Landing = {
  id: "b2b-branding" | "brand-guidelines" | "ai-brand-guidelines";
  service: Service["slug"];
  featured: CaseStudy["slug"];
  /** Other cases, under the featured one */
  related: CaseStudy["slug"][];
  en: LandingCopy;
  es: LandingCopy;
};

export const landings: Landing[] = [
  {
    id: "b2b-branding",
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
          a: "In B2B, the brand mostly shows up in sales material, proposals and events, and the people making those pieces aren't designers. So the templates and rules have to be easy to use.",
        },
        {
          q: "Do you work with B2B companies outside Argentina?",
          a: "Yes. I've worked remotely with companies in the US, Europe and Latin America, in English and Spanish.",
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
          q: "What's the difference between brand guidelines and a brand manual?",
          a: "They're usually the same thing: the document with the rules for using the brand. Some companies call the short version guidelines and the full version a manual.",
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
];

export const landingByPath = (path: string) =>
  landings.find((l) => l.en.path === path || l.es.path === path);
