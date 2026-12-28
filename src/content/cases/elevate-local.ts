import type { StandardCase } from "./types";

export const elevateLocal: StandardCase = {
  eyebrow: { en: "Elevate Local, brand identity", es: "Elevate Local, identidad de marca" },
  intro: {
    en: "One person was opening a marketing agency for medical clinics in Europe. We worked remotely, and I sent each round with a video explaining my decisions.",
    es: "Una persona estaba abriendo una agencia de marketing para clínicas médicas en Europa. Trabajamos a distancia, y le mandé cada ronda con un video donde explicaba mis decisiones.",
  },
  role: { en: "Brand identity designer", es: "Diseñador de identidad de marca" },
  scope: {
    en: "Logo, color, type, motion, usage guide",
    es: "Logo, color, tipografía, motion, guía de uso",
  },
  coverAlt: {
    en: "The Elevate Local logotype with its construction guides",
    es: "El logotipo de Elevate Local con sus guías de construcción",
  },
  summary: {
    start: {
      en: "One person opening an agency, with no brand yet",
      es: "Una persona abriendo su agencia, todavía sin marca",
    },
    contribution: {
      en: "Logo, colors, typeface, usage guide and video",
      es: "Logo, colores, tipografía, guía de uso y video",
    },
    result: {
      en: "The agency now has a brand ready for its website, decks and ads",
      es: "La agencia ya tiene su marca lista para la web, las presentaciones y los anuncios",
    },
    detail: {
      en: "I delivered the logo in four versions, the colors, the typeface, a video and a guide that explains how to use it all.",
      es: "Entregué el logo en cuatro versiones, los colores, la tipografía, un video y una guía que explica cómo usar todo.",
    },
  },
  decisions: [
    {
      title: {
        en: "Neutral colors, with no bright accent",
        es: "Colores neutros, sin un color fuerte",
      },
      why: {
        en: "The agency works with clinics, so I looked for something clean and calm.",
        es: "La agencia trabaja con clínicas, así que busqué algo limpio y tranquilo.",
      },
    },
    {
      title: { en: "An E that works on its own", es: "Una E que funciona sola" },
      why: {
        en: "It is wider than the other letters and stands in for the name in small spaces.",
        es: "Es más ancha que las otras letras y reemplaza al nombre cuando no hay lugar.",
      },
    },
    {
      title: { en: "Explain every round on video", es: "Explicar cada ronda en video" },
      why: {
        en: "We worked remotely. The client could see the design and hear why I had made each choice.",
        es: "Trabajamos a distancia. El cliente podía ver el diseño y escuchar por qué había tomado cada decisión.",
      },
    },
  ],
  changes: {
    title: { en: "What changed at Elevate Local", es: "Qué cambió en Elevate Local" },
    rows: [
      {
        label: "Logo",
        before: { en: "None", es: "No había" },
        now: {
          en: "Four versions, for dark and light backgrounds",
          es: "Cuatro versiones, para fondo oscuro y claro",
        },
      },
      {
        label: { en: "Colors and type", es: "Colores y tipografía" },
        before: { en: "None", es: "No había" },
        now: {
          en: "Four neutral colors and one typeface",
          es: "Cuatro colores neutros y una tipografía",
        },
      },
      {
        label: { en: "Using the brand", es: "Uso de la marca" },
        before: { en: "No rules", es: "No había reglas" },
        now: {
          en: "Files and a guide for the website, decks and ads",
          es: "Archivos y una guía para la web, las presentaciones y los anuncios",
        },
      },
    ],
  },
  chapters: [
    {
      title: {
        en: "I designed the logo in four versions",
        es: "Diseñé el logo en cuatro versiones",
      },
      text: [
        {
          en: "I sketched several ideas with clinic directors in mind, and we picked one together. A dot separates the two words, and the wider E also works on its own.",
          es: "Hice varios bocetos pensando en quienes dirigen las clínicas y elegimos uno juntos. Tiene un punto que separa las dos palabras y una E más ancha, que también funciona sola.",
        },
        {
          en: "The versions are horizontal, stacked, monogram and symbol. Each one comes in dark and light, so there’s always one that fits the space.",
          es: "Las versiones son horizontal, apilada, monograma e isotipo. Cada una está en oscuro y en claro, así siempre hay una que entra en el espacio disponible.",
        },
      ],
      layout: "logos",
      figures: [
        {
          kind: "logo",
          src: "/work/elevate/logo-horizontal-light.webp",
          width: 1600,
          height: 164,
          caption: {
            en: "Primary logo: horizontal, Limestone on Matte Obsidian. It is the first choice whenever it fits.",
            es: "Logo principal: horizontal, Limestone sobre Matte Obsidian. Es la versión que va primero siempre que entra.",
          },
          ratio: "5/2",
          on: "dark",
          logoWidth: "62%",
          wide: true,
        },
        {
          kind: "logo",
          src: "/work/elevate/logo-horizontal-dark.webp",
          width: 1600,
          height: 164,
          caption: {
            en: "Horizontal reversed, Matte Obsidian on Limestone.",
            es: "Horizontal en negativo, Matte Obsidian sobre Limestone.",
          },
          ratio: "16/9",
          on: "light",
          logoWidth: "76%",
        },
        {
          kind: "logo",
          src: "/work/elevate/logo-stacked.webp",
          width: 1521,
          height: 629,
          caption: {
            en: "Stacked, for square formats like social avatars.",
            es: "Apilada, para formatos cuadrados como los avatares de redes.",
          },
          ratio: "16/9",
          on: "light",
          logoWidth: "60%",
        },
        {
          kind: "logo",
          src: "/work/elevate/monogram.webp",
          width: 470,
          height: 286,
          caption: {
            en: "E·L monogram for small sizes. Minimum 46px.",
            es: "Monograma E·L para tamaños chicos. Mínimo: 46 px.",
          },
          ratio: "16/9",
          on: "dark",
          logoHeight: "36%",
        },
        {
          kind: "logo",
          src: "/work/elevate/symbol.webp",
          width: 179,
          height: 286,
          caption: { en: "Symbol: the E on its own.", es: "Isotipo: la E sola." },
          ratio: "16/9",
          on: "light",
          logoHeight: "44%",
        },
      ],
    },
    {
      title: {
        en: "I chose neutral colors and a single typeface",
        es: "Elegí colores neutros y una sola tipografía",
      },
      text: [
        {
          en: "The four colors come from stone and heavy paper. I wanted something clean and calm, because the agency works with clinics.",
          es: "Los cuatro colores salen de la piedra y del papel grueso. Buscaba algo limpio y tranquilo, porque la agencia trabaja con clínicas.",
        },
        {
          en: "The typeface is Geomanist: Ultra for headlines and Medium for everything else.",
          es: "La tipografía es Geomanist: Ultra para los títulos y Medium para el resto de los textos.",
        },
      ],
      layout: "swatches",
      swatches: [
        {
          hex: "#1E1A17",
          ink: "#F0EFEB",
          name: "Matte Obsidian",
          use: { en: "Primary CTA · Authority", es: "CTA principal · Autoridad" },
        },
        {
          hex: "#F0EFEB",
          ink: "#1E1A17",
          name: "Limestone",
          use: { en: "Canvas · Editorial paper", es: "Fondo · Papel editorial" },
        },
        {
          hex: "#D9D2C3",
          ink: "#1E1A17",
          name: "Sand",
          use: { en: "Inactive states · Dividers", es: "Estados inactivos · Divisores" },
        },
        {
          hex: "#A7A39B",
          ink: "#1E1A17",
          name: "Cement",
          use: { en: "Cards · Table structure", es: "Tarjetas · Estructura de tablas" },
        },
      ],
    },
    {
      title: { en: "I animated the presentation video", es: "Animé el video de presentación" },
      text: [
        {
          en: "It shows how the logo comes together, its versions and the typeface. I used it to present the finished brand.",
          es: "Muestra cómo se arma el logo, sus versiones y la tipografía. Lo usé para presentar la marca terminada.",
        },
      ],
      layout: "one",
      figures: [
        {
          kind: "video",
          src: "/work/elevate/elevate-logo-reveal.mp4",
          poster: "/work/elevate/logo-video-poster.webp",
          caption: {
            en: "Elevate Local identity presentation video. Motion by me.",
            es: "Video de presentación de la identidad de Elevate Local. Animación hecha por mí.",
          },
          ratio: "16/9",
        },
      ],
    },
  ],
};
