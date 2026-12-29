export type Locale = "en" | "es";

export type AccentWord = {
  pre: string;
  accent: string;
  post: string;
};

export type LandingCopy = {
  locale: Locale;
  htmlLang: string;
  path: string;
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogUrl: string;
  };
  nav: {
    ariaLabel: string;
    wordmark: string;
    links: readonly { href: string; label: string }[];
    cta: string;
    langAriaLabel: string;
    langEn: string;
    langEs: string;
  };
  hero: {
    eyebrow: string;
    edition: string;
    titleLine1: string;
    titleLine2: AccentWord;
    lede: string;
    priceNote: string;
    cta: string;
    coverAlt: string;
  };
  marquee: readonly string[];
  manifesto: {
    before: string;
    accent: string;
    after: string;
    stats: readonly { n: string; label: string }[];
  };
  lookInside: {
    titleLine1: string;
    titleLine2: AccentWord;
    eyebrow: string;
    moreEyebrow: string;
    moreBody: string;
    cta: string;
    pagePrefix: string;
    pages: readonly { src: string; label: string; num: string }[];
  };
  parts: {
    eyebrow: string;
    helper: string;
    pagePrefix: string;
    items: readonly {
      id: string;
      num: string;
      word: AccentWord;
      range: string;
      blurb: string;
      chapters: readonly { title: string; page: string }[];
    }[];
  };
  letter: {
    eyebrow: string;
    quoteBefore: string;
    quoteEmphasis: string;
    body: string;
    sign: string;
    role: string;
  };
  start: {
    eyebrow: string;
    titleLine1: AccentWord;
    titleLine2: string;
    footnote: string;
    payhipNote: string;
    calmKicker: string;
    calmTitle: string;
    calmLede: string;
    calmPrice: string;
    calmCta: string;
    blueprintKicker: string;
    blueprintTitle: string;
    blueprintLede: string;
    blueprintCta: string;
    priceLabel: string;
    compareRows: readonly { label: string; free: string; paid: string }[];
  };
  app: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: AccentWord;
    lede: string;
    note: string;
    screenAlt: string;
    emailPlaceholder: string;
    emailAriaLabel: string;
    join: string;
    joining: string;
    successTitle: string;
    successText: string;
    error: string;
  };
  faq: {
    title: AccentWord;
    intro: string;
    mail: string;
    items: readonly { q: string; a: string }[];
  };
  closing: {
    titleLine1: string;
    titleLine2: AccentWord;
    lede: string;
    cta: string;
    wordmark: string;
    links: readonly { href: string; label: string }[];
    legal: string;
  };
  dock: {
    title: string;
    note: string;
    cta: string;
  };
  buy: {
    freeFallback: string;
    paidFallback: string;
    checkoutSoon: string;
  };
  modal: {
    closeAriaLabel: string;
    successTitle: string;
    successText: string;
    successClose: string;
    title: string;
    sub: string;
    emailPlaceholder: string;
    emailAriaLabel: string;
    join: string;
    joining: string;
    error: string;
    disclaimer: string;
  };
};
