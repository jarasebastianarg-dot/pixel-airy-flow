import type { StandardCase } from "./types";

export const bWay: StandardCase = {
  eyebrow: {
    en: "B-WAY, packaging, e-commerce and events",
    es: "B-WAY, packaging, e-commerce y eventos",
  },
  intro: {
    en: "B-WAY makes clippers, trimmers and hair dryers for barbers. I worked there for two years from 2023, first as a product designer and then in charge of the brand.",
    es: "B-WAY fabrica máquinas de corte, trimmers y secadores para barberos. Trabajé ahí dos años, desde 2023, primero como diseñador de producto y después a cargo de la marca.",
  },
  role: {
    en: "Product Designer, then Brand Manager",
    es: "Product Designer, después Brand Manager",
  },
  scope: {
    en: "Packaging, e-commerce, events, team lead",
    es: "Packaging, e-commerce, eventos, liderazgo de equipo",
  },
  coverAlt: {
    en: "B-WAY packaging for the Urban, B10K, Sonic and Compact lines",
    es: "Packaging de B-WAY para las líneas Urban, B10K, Sonic y Compact",
  },
  summary: {
    start: { en: "A design team of 2", es: "Un equipo de diseño de 2 personas" },
    contribution: {
      en: "Packaging, online stores, trade show stands and leading the team",
      es: "Packaging, tiendas online, stands y manejo del equipo",
    },
    result: {
      en: "B-WAY opened online stores in Brazil and the US, and the team grew from 2 to 5 people",
      es: "B-WAY abrió tiendas online en Brasil y Estados Unidos, y el equipo pasó de 2 a 5 personas",
    },
    detail: {
      en: "I built and ran both stores, plus the one in Argentina, and led the team as Brand Manager.",
      es: "Armé y manejé esas dos tiendas, además de la de Argentina, y lideré el equipo como Brand Manager.",
    },
  },
  decisions: [
    {
      title: {
        en: "A color and lettering for each line",
        es: "Un color y un lettering para cada línea",
      },
      why: {
        en: "You can tell the products apart on the shelf, and the logo and typeface keep them in one brand.",
        es: "En la góndola se distingue cada producto, y el logo y la tipografía los mantienen en una misma marca.",
      },
    },
    {
      title: { en: "Work directly with the factory", es: "Trabajar directo con la fábrica" },
      why: {
        en: "I followed each box with the factory in China, from the approved dieline to the final print.",
        es: "Seguí cada caja con la fábrica en China, desde el troquel aprobado hasta la impresión final.",
      },
    },
    {
      title: {
        en: "Set up a process so I could delegate",
        es: "Ordenar el proceso para poder delegar",
      },
      why: {
        en: "The company was restructuring. With a standard way of working, I could delegate and keep the quality.",
        es: "La empresa se estaba reestructurando. Con una forma de trabajo común pude delegar sin perder calidad.",
      },
    },
  ],
  changes: {
    title: { en: "What changed at B-WAY", es: "Qué cambió en B-WAY" },
    rows: [
      {
        label: { en: "Team", es: "Equipo" },
        before: { en: "2 people", es: "2 personas" },
        now: {
          en: "5 people, reporting to me as Brand Manager",
          es: "5 personas, a mi cargo como Brand Manager",
        },
      },
      {
        label: { en: "How we worked", es: "Forma de trabajo" },
        before: { en: "The company was restructuring", es: "La empresa se estaba reestructurando" },
        now: {
          en: "Standard processes, so design work could be delegated",
          es: "Procesos estandarizados para poder delegar diseños",
        },
      },
      {
        label: { en: "Online stores", es: "Tiendas online" },
        before: { en: "Brazil and the US yet to open", es: "Brasil y Estados Unidos, por abrir" },
        now: { en: "Argentina, Brazil and the US", es: "Argentina, Brasil y Estados Unidos" },
      },
    ],
  },
  chapters: [
    {
      title: {
        en: "I designed the packaging for each product line",
        es: "Diseñé el packaging de cada línea de producto",
      },
      text: [
        {
          en: "Each line has its own color and lettering. They all share the logo, the typeface and a printed interior, so on the shelf you can tell they’re the same brand.",
          es: "Cada línea tiene su color y su lettering. Todas comparten el logo, la tipografía y el interior impreso, para que en la góndola se note que son de la misma marca.",
        },
        {
          en: "I worked directly with the factory in China, from approving the die-cut to the final print run.",
          es: "Trabajé directo con la fábrica en China, desde que aprobábamos el troquel hasta la impresión final.",
        },
      ],
      layout: "gallery",
      figures: [
        {
          kind: "photo",
          src: "/work/b-way/box-b10k.webp",
          width: 1600,
          height: 1600,
          caption: {
            en: "B10K clipper box, with the print inside the lid and tray.",
            es: "Caja de la máquina B10K, con la impresión interior en la tapa y la bandeja.",
          },
          ratio: "4/3",
        },
        {
          kind: "photo",
          src: "/work/b-way/box-sonic.webp",
          width: 1600,
          height: 1200,
          caption: { en: "Sonic hair dryer box, open.", es: "Caja del secador Sonic, abierta." },
          ratio: "4/3",
        },
        {
          kind: "product",
          src: "/work/b-way/box-compact.webp",
          width: 1600,
          height: 1200,
          caption: { en: "Compact hair dryer box.", es: "Caja del secador Compact." },
          ratio: "4/3",
        },
        {
          kind: "product",
          src: "/work/b-way/box-urban-front.webp",
          width: 1600,
          height: 1200,
          caption: { en: "Urban clipper box, front.", es: "Caja de la máquina Urban, frente." },
          ratio: "4/3",
        },
        {
          kind: "product",
          src: "/work/b-way/box-urban-back.webp",
          width: 1600,
          height: 1200,
          caption: {
            en: "Urban clipper box, back, with specs.",
            es: "Caja de la máquina Urban, dorso, con especificaciones.",
          },
          ratio: "4/3",
        },
        {
          kind: "photo",
          src: "/work/b-way/boxes-b10k-accessories.webp",
          width: 1600,
          height: 1280,
          caption: { en: "B10K accessories boxes.", es: "Cajas de accesorios de la B10K." },
          ratio: "4/3",
        },
      ],
    },
    {
      title: {
        en: "I built the online stores for Argentina, Brazil and the US",
        es: "Armé las tiendas online de Argentina, Brasil y Estados Unidos",
      },
      text: [
        {
          en: "Argentina’s is on Tiendanube and the other two are on Shopify. I took care of the catalog, copy and payment methods for each country, and ran them day to day.",
          es: "La de Argentina está en Tiendanube y las otras dos en Shopify. Me ocupé del catálogo, los textos y los medios de pago de cada país, y las manejé en el día a día.",
        },
      ],
      layout: "three",
      figures: [
        {
          kind: "screenshot",
          src: "/work/b-way/store-argentina.webp",
          width: 1200,
          height: 5124,
          caption: {
            en: "Argentina, on Tiendanube. Homepage in Spanish.",
            es: "Argentina, en Tiendanube. Homepage en español.",
          },
          ratio: "3/4",
          label: "B-WAY · Argentina",
        },
        {
          kind: "screenshot",
          src: "/work/b-way/store-brazil.webp",
          width: 1200,
          height: 4182,
          caption: {
            en: "Brazil, on Shopify. Homepage in Portuguese.",
            es: "Brasil, en Shopify. Homepage en portugués.",
          },
          ratio: "3/4",
          label: { en: "B-WAY · Brazil", es: "B-WAY · Brasil" },
        },
        {
          kind: "screenshot",
          src: "/work/b-way/store-united-states.webp",
          width: 1200,
          height: 3812,
          caption: {
            en: "United States, on Shopify. In English with a Spanish option.",
            es: "Estados Unidos, en Shopify. En inglés con opción en español.",
          },
          ratio: "3/4",
          label: { en: "B-WAY · United States", es: "B-WAY · Estados Unidos" },
        },
      ],
    },
    {
      title: {
        en: "I designed and built the Barber Week stands",
        es: "Diseñé y armé los stands de la Barber Week",
      },
      text: [
        {
          en: "They were for the Buenos Aires and Brazil editions. I did the design and graphics, and coordinated logistics and setup. I traveled to Brazil to build the stand and work at it.",
          es: "Fueron para las ediciones de Buenos Aires y de Brasil. Hice el diseño y la gráfica, y coordiné la logística y el armado. A Brasil viajé para armar el stand y atenderlo.",
        },
        {
          en: "I also trained the brand educators who ran the live demos.",
          es: "También capacité a los brand educators que hacían las demostraciones en vivo.",
        },
      ],
      layout: "two",
      figures: [
        {
          kind: "photo",
          src: "/work/b-way/barber-week-stand.webp",
          width: 1152,
          height: 864,
          caption: {
            en: "The front of the stand at Barber Week Brazil.",
            es: "La fachada del stand en la Barber Week de Brasil.",
          },
          ratio: "4/3",
        },
        {
          kind: "photo",
          src: "/work/b-way/barber-week-chairs.webp",
          width: 1152,
          height: 864,
          caption: {
            en: "The barber station, with the product displays behind it.",
            es: "El puesto de barbería, con las vitrinas de producto atrás.",
          },
          ratio: "4/3",
        },
      ],
    },
  ],
};
