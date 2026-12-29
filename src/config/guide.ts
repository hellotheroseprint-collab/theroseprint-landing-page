import type { Locale } from "./copy/types";

const rawProductId = import.meta.env.VITE_PAYHIP_PRODUCT_ID?.trim() ?? "";
const rawEsProductId = import.meta.env.VITE_PAYHIP_PRODUCT_ID_ES?.trim() ?? "";
const rawCheckoutUrl = import.meta.env.VITE_GUIDE_CHECKOUT_URL?.trim() ?? "";
const rawFreeProductId =
  import.meta.env.VITE_PAYHIP_FREE_PRODUCT_ID?.trim() ?? "";
const rawEsFreeProductId =
  import.meta.env.VITE_PAYHIP_FREE_PRODUCT_ID_ES?.trim() ?? "";

export const GUIDE_PRICE_USD = 26;
export const GUIDE_PRICE_USD_ES = 17;

export const GUIDE_TITLE = "The Rosacea Blueprint";
export const GUIDE_TITLE_ES = "El mapa de la rosácea";

export const GUIDE_FACTS = [
  { key: "36", val: "pages, in three parts — understand, care, live" },
  { key: "3", val: "printable worksheets — triggers, tracker, derm checklist" },
  { key: "PDF", val: "instant download, yours to keep and print" },
] as const;

export const GUIDE_PREVIEW_PAGES = [
  {
    src: "/guide/preview-contents.png",
    label: "What's inside",
    num: "02",
  },
  {
    src: "/guide/preview-roseprint.png",
    label: "This is the roseprint",
    num: "03",
  },
  {
    src: "/guide/preview-types.png",
    label: "The four faces of rosacea",
    num: "08",
  },
  {
    src: "/guide/preview-myths.png",
    label: "Myths, and what's actually true",
    num: "09",
  },
] as const;

export type GuidePreviewPage = (typeof GUIDE_PREVIEW_PAGES)[number];

export const PAYHIP_PRODUCT_ID = rawProductId || undefined;
export const PAYHIP_PRODUCT_ID_ES = rawEsProductId || "cXKd4";

function payhipProductUrl(productId: string): string {
  return `https://payhip.com/b/${encodeURIComponent(productId)}`;
}

function payhipCheckoutUrl(productId: string): string {
  return `https://payhip.com/buy?link=${encodeURIComponent(productId)}`;
}

export function paidGuideProductId(locale: Locale): string | undefined {
  if (locale === "es") return PAYHIP_PRODUCT_ID_ES;
  return PAYHIP_PRODUCT_ID;
}

export function isPaidGuideCheckoutReady(locale: Locale): boolean {
  if (locale === "en" && rawCheckoutUrl) return true;
  return Boolean(paidGuideProductId(locale));
}

export function guidePurchaseUrl(
  source: GuideCtaSource,
  locale: Locale,
): string | undefined {
  const productId = paidGuideProductId(locale);
  if (source === "hero") {
    if (productId) return payhipProductUrl(productId);
    return locale === "en" ? rawCheckoutUrl || undefined : undefined;
  }
  if (locale === "en" && rawCheckoutUrl) return rawCheckoutUrl;
  return productId ? payhipCheckoutUrl(productId) : undefined;
}

export type GuideCtaSource =
  | "hero"
  | "nav"
  | "section"
  | "app"
  | "faq"
  | "footer"
  | "final-cta"
  | "free-section"
  | "dock"
  | "pages"
  | "compare";

/* ── Free starter guide ─────────────────────────────────────────
   A $0 Payhip product: Payhip collects the email and delivers the PDF,
   so the site only has to link out to it. */

export const FREE_GUIDE_PRODUCT_ID = rawFreeProductId || "LzXQf";
export const FREE_GUIDE_PRODUCT_ID_ES = rawEsFreeProductId || "BTKet";

export const FREE_GUIDE_TITLE = "The Calm Kit";

export function freeGuideProductId(locale: Locale): string {
  return locale === "es" ? FREE_GUIDE_PRODUCT_ID_ES : FREE_GUIDE_PRODUCT_ID;
}

export function freeGuideUrl(locale: Locale): string {
  return payhipProductUrl(freeGuideProductId(locale));
}

export const FREE_GUIDE_FACTS = [
  "Six gentle rituals for a calmer face — and not one of them goes on your skin",
  "8 pages of things you can do tonight, with what you already have at home",
  "One honest page on home remedies",
  "A tear-out checklist for tonight",
] as const;
