import {
  FREE_GUIDE_TITLE,
  GUIDE_PRICE_USD_ES,
  GUIDE_TITLE,
} from "../guide";
import type { LandingCopy } from "./types";

const FAQ_MAIL = "hello@theroseprint.com";

export const esCopy: LandingCopy = {
  locale: "es",
  htmlLang: "es",
  path: "/es/",
  meta: {
    title: "The Roseprint — recursos, guías y herramientas prácticas sobre rosácea",
    description:
      "La rosácea es más que enrojecimiento. The Roseprint crea recursos sobre rosácea con base en la evidencia: una guía práctica de $17, una guía inicial gratuita y una app para seguir tu piel con el tiempo.",
    ogTitle:
      "The Roseprint — recursos, guías y herramientas prácticas sobre rosácea",
    ogDescription:
      "La rosácea es más que enrojecimiento. Entiende tu piel, observa qué la afecta y avanza con más información: la guía The Rosacea Blueprint, una guía inicial gratuita y la app, muy pronto.",
    ogUrl: "https://www.theroseprint.app/es/",
  },
  nav: {
    ariaLabel: "Principal",
    wordmark: "the roseprint.",
    links: [
      { href: "#inside", label: "Por dentro" },
      { href: "#parts", label: "Las tres partes" },
      { href: "#letter", label: "Quién escribe" },
      { href: "#start", label: "Gratis o completa" },
    ],
    cta: `$${GUIDE_PRICE_USD_ES} · Obtener`,
    langAriaLabel: "Idioma",
    langEn: "EN",
    langEs: "ES",
  },
  hero: {
    eyebrow: GUIDE_TITLE,
    edition: "Primera edición",
    titleLine1: "Entiende tu",
    titleLine2: { pre: "ros", accent: "á", post: "cea." },
    lede: "Una guía de 36 páginas para entender tu rosácea, de alguien que lleva diez años con ella y cuatro con la piel en calma.",
    priceNote: "pago único · PDF al instante",
    cta: "Obtener la guía →",
    coverAlt: "Portada de El mapa de la rosácea",
  },
  marquee: [
    "36 páginas",
    "Tres hojas de trabajo imprimibles",
    "PDF al instante",
    "Escrita por alguien que vive con ella",
    "Sin suscripción",
    "La ciencia, en lenguaje claro",
  ],
  manifesto: {
    before: "No es una cura. Es un ",
    accent: "mapa",
    after: " para seguir en tu propia piel.",
    stats: [
      { n: "10", label: "años viviendo con rosácea, brote a brote" },
      { n: "4+", label: "años en calma, y la rutina que la mantuvo así" },
      { n: "36", label: "páginas, escritas con cuidado y en lenguaje claro" },
    ],
  },
  lookInside: {
    titleLine1: "Mira unas",
    titleLine2: { pre: "p", accent: "á", post: "ginas primero." },
    eyebrow: "Por dentro",
    moreEyebrow: "Y 32 más",
    moreBody: "La rutina, los desencadenantes, las hojas imprimibles.",
    cta: `Obtenerla — $${GUIDE_PRICE_USD_ES}`,
    pagePrefix: "pág.",
    pages: [
      {
        src: "/guide/es/preview-contents.png",
        label: "Qué vas a encontrar",
        num: "02",
      },
      {
        src: "/guide/es/preview-roseprint.png",
        label: "Esto es the roseprint",
        num: "03",
      },
      {
        src: "/guide/es/preview-types.png",
        label: "Las cuatro caras de la rosácea",
        num: "08",
      },
      {
        src: "/guide/es/preview-myths.png",
        label: "Mitos y verdades",
        num: "09",
      },
    ],
  },
  parts: {
    eyebrow: "Tres partes · 36 páginas",
    helper: "Léela de principio a fin, o ve directo a lo que necesitas hoy.",
    pagePrefix: "págs.",
    items: [
      {
        id: "understand",
        num: "01",
        word: { pre: "Entend", accent: "e", post: "r" },
        range: "03–13",
        blurb:
          "Qué es realmente la rosácea, sus cuatro caras, los mitos que conviene soltar y cómo encontrar tus propios desencadenantes.",
        chapters: [
          { title: "Qué es la rosácea, en palabras simples", page: "07" },
          { title: "Las cuatro caras de la rosácea", page: "08" },
          { title: "Mitos, y lo que sí es cierto", page: "09" },
          { title: "Las tres capas que importan", page: "10" },
          { title: "Más allá de la superficie: nervios e intestino", page: "11" },
          { title: "Lista breve de desencadenantes · hoja de trabajo", page: "13" },
        ],
      },
      {
        id: "care",
        num: "02",
        word: { pre: "Cuid", accent: "a", post: "r" },
        range: "15–24",
        blurb:
          "La rutina de mañana y de noche que se sostuvo, los ingredientes que conviene buscar o evitar, y el camino que seguí sin antibióticos.",
        chapters: [
          { title: "Tu rutina de mañana y de noche", page: "15" },
          { title: "Ingredientes para buscar y evitar", page: "16" },
          { title: "Tus mejores aliados · productos", page: "17" },
          { title: "Maquillaje que nunca me ha fallado", page: "19" },
          { title: "El camino que seguí, sin antibióticos", page: "21" },
          { title: "Cuando la rosácea llega a los ojos", page: "23" },
        ],
      },
      {
        id: "live",
        num: "03",
        word: { pre: "Viv", accent: "i", post: "r" },
        range: "26–36",
        blurb:
          "Comida, movimiento, estrés y sueño, además de los análisis que vale la pena pedir y qué llevar a tu dermatólogo.",
        chapters: [
          { title: "Estrés, comida y sol", page: "26" },
          { title: "Cómo lo manejo: comida, movimiento, sueño", page: "27" },
          { title: "Análisis que vale la pena pedir", page: "31" },
          { title: "Cuando el brote se siente más fuerte que tú", page: "32" },
          { title: "Lista para el dermatólogo · imprimible", page: "33" },
          { title: "Registro de brotes · imprimible", page: "34" },
        ],
      },
    ],
  },
  letter: {
    eyebrow: "Una carta para empezar · página 03",
    quoteBefore:
      "Entré esperando una cita cualquiera de martes. Salí con una afección crónica de la piel — ",
    quoteEmphasis: "de por vida.",
    body: "No voy a prometer que tu rosácea se cure, ni a decir que tengo tu receta exacta: cada piel es distinta. Lo que sí voy a compartir es todo lo que aprendí en diez años: la ciencia, la rutina y las prácticas que calmaron mi piel y la mantuvieron así.",
    sign: "— the roseprint",
    role: "Fundadora",
  },
  start: {
    eyebrow: "Dos formas de empezar",
    titleLine1: { pre: "Cálmala esta n", accent: "o", post: "che," },
    titleLine2: "o entiéndela de verdad.",
    footnote: "Las dos se entregan por Payhip. Ninguna requiere la otra.",
    payhipNote: "Pago seguro con Payhip",
    calmKicker: "Para empezar, gratis",
    calmTitle: FREE_GUIDE_TITLE,
    calmLede:
      "Para las noches en que la piel arde y necesitas que pare. Seis rituales suaves, con lo que ya tienes en casa.",
    calmPrice: "Gratis",
    calmCta: "Obtener The Calm Kit gratis",
    blueprintKicker: "La guía completa",
    blueprintTitle: GUIDE_TITLE,
    blueprintLede:
      "El mapa entero: qué es la rosácea, la rutina que se sostuvo, los desencadenantes que conviene probar primero y qué preguntarle a tu dermatólogo.",
    blueprintCta: `Obtener la guía — $${GUIDE_PRICE_USD_ES}`,
    priceLabel: `$${GUIDE_PRICE_USD_ES}`,
    compareRows: [
      { label: "Extensión", free: "8 páginas", paid: "36 páginas" },
      {
        label: "Rituales para calmar esta noche",
        free: "Incluido",
        paid: "Incluido",
      },
      {
        label: "Rutina e ingredientes de mañana y noche",
        free: "—",
        paid: "Incluido",
      },
      {
        label: "Desencadenantes, comida, estrés y sueño",
        free: "—",
        paid: "Incluido",
      },
      { label: "Productos y maquillaje", free: "—", paid: "Incluido" },
      { label: "Hojas imprimibles", free: "1 lista", paid: "3 hojas" },
    ],
  },
  app: {
    eyebrow: "Muy pronto · la app",
    titleBefore: "Sigue los brotes, encuentra patrones, mantén la r",
    titleAccent: { pre: "", accent: "u", post: "tina." },
    lede: "La app de The Roseprint es un espacio personal para entender tu rosácea con el tiempo. Únete a la lista de espera para enterarte primero.",
    note: "Gratis. Sin spam, nunca.",
    screenAlt: "Pantalla de inicio de la app de Roseprint",
    emailPlaceholder: "Correo electrónico",
    emailAriaLabel: "Correo electrónico",
    join: "Unirme",
    joining: "Uniéndote…",
    successTitle: "¡Ya estás dentro!",
    successText:
      "Revisa tu correo para confirmar tu lugar en la lista de espera.",
    error: "Algo salió mal. Inténtalo de nuevo.",
  },
  faq: {
    title: { pre: "Pregunt", accent: "a", post: "s" },
    intro: "¿Otra duda? Escribe a",
    mail: FAQ_MAIL,
    items: [
      {
        q: `¿Qué recibo exactamente por $${GUIDE_PRICE_USD_ES}?`,
        a: "Un PDF de 36 páginas en tres partes — entender, cuidar, vivir — más tres hojas de trabajo imprimibles. Un solo pago, tuyo para guardar e imprimir.",
      },
      {
        q: "¿Cómo lo recibo después de pagar?",
        a: "El pago lo gestiona Payhip. Recibes la descarga al instante y un correo con el PDF.",
      },
      {
        q: "¿Es una guía médica?",
        a: "No. Es la experiencia de una persona durante diez años con rosácea y la investigación detrás. No reemplaza a un dermatólogo: la lista te ayuda a aprovechar mejor la consulta.",
      },
      {
        q: "¿Puedo pedir un reembolso?",
        a: "Como es una descarga digital inmediata, todas las ventas son finales. Lee primero las páginas de muestra, o empieza con The Calm Kit gratis.",
      },
      {
        q: "¿La app está incluida?",
        a: "La app todavía está en desarrollo. Unirte a la lista de espera es gratis e independiente de la guía.",
      },
    ],
  },
  closing: {
    titleLine1: "Empieza por",
    titleLine2: { pre: "d", accent: "o", post: "nde estás." },
    lede: "Léela esta noche. Imprime las hojas mañana. Lleva la lista a tu próxima consulta.",
    cta: `Obtener la guía — $${GUIDE_PRICE_USD_ES}`,
    wordmark: "the roseprint.",
    links: [
      { href: "#top", label: GUIDE_TITLE },
      { href: "#start", label: FREE_GUIDE_TITLE },
      { href: `mailto:${FAQ_MAIL}`, label: FAQ_MAIL },
    ],
    legal:
      "© 2026 The Roseprint. No es consejo médico: consulta siempre a un dermatólogo para el diagnóstico y el tratamiento.",
  },
  dock: {
    title: GUIDE_TITLE,
    note: `$${GUIDE_PRICE_USD_ES} · PDF al instante`,
    cta: "Obtener",
  },
  buy: {
    freeFallback: "Obtener la guía gratis →",
    paidFallback: `Obtener la guía — $${GUIDE_PRICE_USD_ES}`,
    checkoutSoon: "El pago estará disponible pronto",
  },
  modal: {
    closeAriaLabel: "Cerrar",
    successTitle: "¡Ya estás dentro!",
    successText:
      "Revisa tu correo para confirmar tu lugar en la lista de espera.",
    successClose: "Entendido",
    title: "Sé de las primeras personas en probar la app de The Roseprint",
    sub: "Únete a la lista de espera para acceso anticipado — sin spam, nunca.",
    emailPlaceholder: "Correo electrónico",
    emailAriaLabel: "Correo electrónico",
    join: "Unirme a la lista",
    joining: "Uniéndote…",
    error: "Algo salió mal. Inténtalo de nuevo.",
    disclaimer:
      "Respetamos tu privacidad. Puedes darte de baja cuando quieras.",
  },
};
