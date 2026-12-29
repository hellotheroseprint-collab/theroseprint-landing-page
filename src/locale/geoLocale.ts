import type { Locale } from "../config/copy/types";

export const LOCALE_PREFERENCE_KEY = "rp_locale";
export const COUNTRY_LOOKUP_URL = "https://api.country.is/";
export const COUNTRY_LOOKUP_TIMEOUT_MS = 1500;

export const SPANISH_SPEAKING_COUNTRIES = [
  "AR",
  "BO",
  "CL",
  "CO",
  "CR",
  "CU",
  "DO",
  "EC",
  "SV",
  "GQ",
  "GT",
  "HN",
  "MX",
  "NI",
  "PA",
  "PY",
  "PE",
  "PR",
  "ES",
  "UY",
  "VE",
] as const;

const SPANISH_COUNTRY_SET = new Set<string>(SPANISH_SPEAKING_COUNTRIES);

export function isEnglishHomepage(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  return path === "/";
}

export function isSpanishSpeakingCountry(countryCode: string | null | undefined): boolean {
  if (!countryCode) return false;
  return SPANISH_COUNTRY_SET.has(countryCode.trim().toUpperCase());
}

export function isCrawler(userAgent: string): boolean {
  return /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|preview|whatsapp|telegrambot/i.test(
    userAgent,
  );
}

export function getLocalePreference(): Locale | null {
  try {
    const value = localStorage.getItem(LOCALE_PREFERENCE_KEY);
    if (value === "en" || value === "es") return value;
  } catch {
    /* localStorage unavailable */
  }
  return null;
}

export function saveLocalePreference(locale: Locale): void {
  try {
    localStorage.setItem(LOCALE_PREFERENCE_KEY, locale);
  } catch {
    /* localStorage unavailable */
  }
}

export async function lookupCountryCode(
  timeoutMs = COUNTRY_LOOKUP_TIMEOUT_MS,
): Promise<string | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(COUNTRY_LOOKUP_URL, { signal: controller.signal });
    if (!response.ok) return null;
    const data = (await response.json()) as { country?: string };
    if (typeof data.country !== "string") return null;
    return data.country.trim().toUpperCase();
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}
