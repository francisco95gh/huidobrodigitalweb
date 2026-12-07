export const site = {
  brand: "Huidobro Digital",
  logo: {
    src: "/assets/logo.png",
    width: 1254,
    height: 1254,
    alt: "Huidobro Digital",
  },
  background: {
    src: "/assets/bg-blue.png",
    width: 1672,
    height: 941,
  },
  nav: {
    servicios: "Servicios",
    proceso: "Cómo trabajamos",
    founder: "Founder",
    open: "Abrir menú",
    close: "Cerrar menú",
  },
  hero: {
    eyebrow: "MARKETING · AUTOMATIZACIÓN · WEB",
    titleLead: "Impulsa tu negocio",
    titleRest: "con soluciones digitales",
    subtitle:
      "Soluciones digitales para atraer clientes, automatizar su atención y hacer crecer tu negocio.",
    cta: "Contáctanos aquí",
    video: "/assets/_inbox/exportalpha-transparent-clc8l2Xfl4H_3TVmdb-SG.webm",
  },
  canvas: {
    desktop: "/assets/_inbox/lienzo%20Desktop.mp4?v=170134",
    mobile: "/assets/_inbox/lienzo%20mobile.mp4?v=170205",
  },
  solutions: {
    eyebrow: "SOLUCIONES DIGITALES",
    title: "Atrae. Filtra. Convierte.",
    items: [
      {
        id: "marketing" as const,
        title: "Ecosistema de Marketing",
        src: "/assets/solutions/ecosistema-de-marketing.png",
        width: 550,
        height: 651,
        alt: "Ecosistema de Marketing. Solicitar",
        detail: "/assets/_inbox/01-ecosistema-marketing-360.png",
        product: "Marketing 360",
        price: "$500.000 CLP mensuales",
      },
      {
        id: "chatbots" as const,
        title: "Integración de Chatbots",
        src: "/assets/solutions/integracion-de-chatbots.png",
        width: 532,
        height: 650,
        alt: "Integración de Chatbots, conversación con Taller Mecánico. Solicitar",
        detail: "/assets/_inbox/02-integracion-chatbots.png",
        product: "Integración de Chatbots",
        price: "$300.000 CLP",
      },
      {
        id: "rebranding" as const,
        title: "Rebranding web",
        src: "/assets/solutions/rebranding-web.png",
        width: 556,
        height: 651,
        alt: "Rebranding web de TRACCIÓN 4X4. Solicitar",
        detail: "/assets/_inbox/03-rebranding-web%20(1).png",
        product: "Rebranding Web",
        price: "$500.000 CLP",
      },
    ],
  },
  process: {
    title: "CÓMO TRABAJAMOS",
    steps: [
      {
        title: "Reunión Online",
        src: "/assets/process/reunion-online.png",
        width: 540,
        height: 561,
        alt: "Reunión Online",
      },
      {
        title: "Elegimos soluciones",
        src: "/assets/process/elegimos-soluciones.png",
        width: 534,
        height: 561,
        alt: "Elegimos soluciones",
      },
      {
        title: "Implementamos",
        src: "/assets/process/implementamos.png",
        width: 540,
        height: 563,
        alt: "Implementamos",
      },
    ],
  },
  trust: {
    title: "Clientes que han confiado en Huidobro Digital",
    hint: "Desliza",
    clients: [1, 2, 4, 5, 3, 6, 7].map((n) =>
      n === 2
        ? "/assets/_inbox/card%20cliente%202.webm?v=195330"
        : `/assets/_inbox/card%20cliente%20${n}.webm`,
    ),
  },
  founder: {
    eyebrow: "FOUNDER",
    title: "Estrategia, creatividad y tecnología en un mismo proyecto.",
    body: "Fundé Huidobro Digital para ayudar a marcas y empresas a crecer en el entorno digital, uniendo estrategia, creatividad y tecnología en soluciones efectivas, medibles y escalables.",
    cta: "Agenda una reunión",
    src: "/assets/founder.png",
    width: 1254,
    height: 1254,
    alt: "Fundador de Huidobro Digital",
  },
};
