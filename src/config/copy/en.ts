import {
  FREE_GUIDE_TITLE,
  GUIDE_PREVIEW_PAGES,
  GUIDE_PRICE_USD,
  GUIDE_TITLE,
} from "../guide";
import type { LandingCopy } from "./types";

const FAQ_MAIL = "hello@theroseprint.com";

export const enCopy: LandingCopy = {
  locale: "en",
  htmlLang: "en",
  path: "/",
  meta: {
    title: "The Roseprint — practical rosacea resources, guides and tools",
    description:
      "Rosacea is more than redness. The Roseprint makes evidence-informed rosacea resources: a practical $26 guide, a free starter guide, and an app to track your skin over time.",
    ogTitle: "The Roseprint — practical rosacea resources, guides and tools",
    ogDescription:
      "Rosacea is more than redness. Understand your skin, track what affects it, and find a more informed way forward — with the Rosacea Blueprint guide, a free starter guide, and the app coming soon.",
    ogUrl: "https://www.theroseprint.app/",
  },
  nav: {
    ariaLabel: "Primary",
    wordmark: "the roseprint.",
    links: [
      { href: "#inside", label: "Look inside" },
      { href: "#parts", label: "The three parts" },
      { href: "#letter", label: "The author" },
      { href: "#start", label: "Free or full" },
    ],
    cta: `$${GUIDE_PRICE_USD} · Get it`,
    langAriaLabel: "Language",
    langEn: "EN",
    langEs: "ES",
  },
  hero: {
    eyebrow: GUIDE_TITLE,
    edition: "Edition one",
    titleLine1: "Know your",
    titleLine2: { pre: "sk", accent: "i", post: "n." },
    lede: "A 36-page guide to understanding your rosacea — from someone who has lived with it for ten years, and been calm for four.",
    priceNote: "one-time · instant PDF",
    cta: "Get the Blueprint →",
    coverAlt: "The Rosacea Blueprint cover",
  },
  marquee: [
    "36 pages",
    "Three printable worksheets",
    "Instant PDF",
    "Written by someone who lives with it",
    "No subscription",
    "The science in plain language",
  ],
  manifesto: {
    before: "Not a cure. A ",
    accent: "map",
    after: " you can follow on your own skin.",
    stats: [
      { n: "10", label: "years living with rosacea, tracked flare by flare" },
      { n: "4+", label: "years calm — and the routine that kept it there" },
      { n: "36", label: "pages, written down properly, in plain language" },
    ],
  },
  lookInside: {
    titleLine1: "Turn a few",
    titleLine2: { pre: "p", accent: "a", post: "ges first." },
    eyebrow: "Look inside",
    moreEyebrow: "And 32 more",
    moreBody: "The routine, the triggers, the printables.",
    cta: `Get it — $${GUIDE_PRICE_USD}`,
    pagePrefix: "p.",
    pages: [
      { ...GUIDE_PREVIEW_PAGES[0], label: "What's inside" },
      { ...GUIDE_PREVIEW_PAGES[1], label: "This is the roseprint" },
      { ...GUIDE_PREVIEW_PAGES[2], label: "The four faces of rosacea" },
      { ...GUIDE_PREVIEW_PAGES[3], label: "Myths, and what's actually true" },
    ],
  },
  parts: {
    eyebrow: "Three parts · 36 pages",
    helper: "Read it start to finish, or go straight to what you need today.",
    pagePrefix: "pp.",
    items: [
      {
        id: "understand",
        num: "01",
        word: { pre: "Underst", accent: "a", post: "nd" },
        range: "03–13",
        blurb:
          "What rosacea actually is, its four faces, the myths worth dropping — and how to find your own triggers.",
        chapters: [
          { title: "What's rosacea, in simple terms", page: "07" },
          { title: "The four faces of rosacea", page: "08" },
          { title: "Myths, and what's actually true", page: "09" },
          { title: "The three layers that matter", page: "10" },
          { title: "Beyond the surface: nerves and gut", page: "11" },
          { title: "Trigger shortlist · worksheet", page: "13" },
        ],
      },
      {
        id: "care",
        num: "02",
        word: { pre: "C", accent: "a", post: "re" },
        range: "15–24",
        blurb:
          "The AM and PM routine that held, the ingredients to seek and skip, and the route I took without antibiotics.",
        chapters: [
          { title: "Your AM and PM routine", page: "15" },
          { title: "Ingredients to seek and skip", page: "16" },
          { title: "Your best allies · product picks", page: "17" },
          { title: "Makeup that has never turned on me", page: "19" },
          { title: "The route I took, without antibiotics", page: "21" },
          { title: "When rosacea reaches your eyes", page: "23" },
        ],
      },
      {
        id: "live",
        num: "03",
        word: { pre: "L", accent: "i", post: "ve" },
        range: "26–36",
        blurb:
          "Food, movement, stress and sleep — plus the tests worth asking for and what to bring to your dermatologist.",
        chapters: [
          { title: "Stress, food and sun", page: "26" },
          { title: "How I handle it: food, movement, sleep", page: "27" },
          { title: "Tests worth asking for", page: "31" },
          { title: "When the flare feels louder than you", page: "32" },
          { title: "Dermatologist checklist · printable", page: "33" },
          { title: "Flare-up tracker · printable", page: "34" },
        ],
      },
    ],
  },
  letter: {
    eyebrow: "A letter to start · page 03",
    quoteBefore:
      "I walked in expecting a regular Tuesday appointment. I walked out with a chronic skin condition — ",
    quoteEmphasis: "for life.",
    body: "I won't promise your rosacea will be cured, and I won't claim to have your exact recipe — every skin is different. What I will share is everything I've learned in ten years: the science, the routine, and the practices that got my skin calm and kept it there.",
    sign: "— the roseprint",
    role: "Founder",
  },
  start: {
    eyebrow: "Two ways to start",
    titleLine1: { pre: "Calm t", accent: "o", post: "night," },
    titleLine2: "or understand it for good.",
    footnote: "Both are delivered by Payhip — neither requires the other.",
    payhipNote: "Secure checkout via Payhip",
    calmKicker: "Free starter",
    calmTitle: FREE_GUIDE_TITLE,
    calmLede:
      "For the evenings when your skin is hot and you need it to stop. Six gentle rituals, with what you already have at home.",
    calmPrice: "Free",
    calmCta: "Get the free Calm Kit",
    blueprintKicker: "The full guide",
    blueprintTitle: GUIDE_TITLE,
    blueprintLede:
      "The whole map — what rosacea is, the routine that held, the triggers worth testing first, and what to ask your dermatologist.",
    blueprintCta: `Get the Blueprint — $${GUIDE_PRICE_USD}`,
    priceLabel: `$${GUIDE_PRICE_USD}`,
    compareRows: [
      { label: "Length", free: "8 pages", paid: "36 pages" },
      { label: "Calming rituals for tonight", free: "Included", paid: "Included" },
      { label: "AM / PM routine and ingredients", free: "—", paid: "Included" },
      { label: "Triggers, food, stress and sleep", free: "—", paid: "Included" },
      { label: "Product and makeup picks", free: "—", paid: "Included" },
      { label: "Printable worksheets", free: "1 checklist", paid: "3 worksheets" },
    ],
  },
  app: {
    eyebrow: "Coming soon · the app",
    titleBefore: "Track flares, spot patterns, keep the r",
    titleAccent: { pre: "", accent: "o", post: "utine." },
    lede: "The Roseprint app is a personal space to understand your rosacea over time. Join the waitlist to hear first.",
    note: "Free to join. No spam, ever.",
    screenAlt: "Roseprint app home screen",
    emailPlaceholder: "Email address",
    emailAriaLabel: "Email address",
    join: "Join",
    joining: "Joining…",
    successTitle: "You're in!",
    successText: "Check your inbox to confirm your spot on the waitlist.",
    error: "Something went wrong. Please try again.",
  },
  faq: {
    title: { pre: "Questi", accent: "o", post: "ns" },
    intro: "Something else? Write to",
    mail: FAQ_MAIL,
    items: [
      {
        q: `What exactly do I get for $${GUIDE_PRICE_USD}?`,
        a: "A 36-page PDF in three parts — understand, care, live — plus three printable worksheets. One-time payment, yours to keep and print.",
      },
      {
        q: "How do I get it after I pay?",
        a: "Checkout is handled by Payhip. You get an instant download after payment, and an email with the PDF.",
      },
      {
        q: "Is this a medical guide?",
        a: "No. It's one person's ten years with rosacea and the research behind it. It doesn't replace a dermatologist — the checklist helps you get more from your appointment.",
      },
      {
        q: "Can I get a refund?",
        a: "Because it's an instant digital download, all sales are final. Read the sample pages first, or start with the free Calm Kit.",
      },
      {
        q: "Is the app included?",
        a: "The app is still in development. Joining the waitlist is free and separate from the guide.",
      },
    ],
  },
  closing: {
    titleLine1: "Start where",
    titleLine2: { pre: "y", accent: "o", post: "u are." },
    lede: "Read it tonight. Print the worksheets tomorrow. Take the checklist to your next appointment.",
    cta: `Get the Blueprint — $${GUIDE_PRICE_USD}`,
    wordmark: "the roseprint.",
    links: [
      { href: "#top", label: GUIDE_TITLE },
      { href: "#start", label: FREE_GUIDE_TITLE },
      { href: `mailto:${FAQ_MAIL}`, label: FAQ_MAIL },
    ],
    legal:
      "© 2026 The Roseprint. Not medical advice — always see a dermatologist for diagnosis and treatment.",
  },
  dock: {
    title: GUIDE_TITLE,
    note: `$${GUIDE_PRICE_USD} · instant PDF`,
    cta: "Get it",
  },
  buy: {
    freeFallback: "Get the free guide →",
    paidFallback: `Get the guide — $${GUIDE_PRICE_USD}`,
    checkoutSoon: "Checkout coming soon",
  },
  modal: {
    closeAriaLabel: "Close modal",
    successTitle: "You're in!",
    successText: "Check your inbox to confirm your spot on the waitlist.",
    successClose: "Got it",
    title: "Be the first to try The Roseprint app",
    sub: "Join the waitlist for early access — no spam, ever.",
    emailPlaceholder: "Email address",
    emailAriaLabel: "Email address",
    join: "Join the waitlist",
    joining: "Joining…",
    error: "Something went wrong. Please try again.",
    disclaimer: "We respect your privacy. Unsubscribe at anytime.",
  },
};
