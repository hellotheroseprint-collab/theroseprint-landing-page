import type { Locale } from "./copy/types";

export const EN_PATH = "/";
export const ES_PATH = "/es/";

export function getLocaleFromPath(pathname: string): Locale {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/es" || path.startsWith("/es/")) return "es";
  return "en";
}

export function getLocale(): Locale {
  if (typeof window === "undefined") return "en";
  return getLocaleFromPath(window.location.pathname);
}

export function pathForLocale(locale: Locale): string {
  return locale === "es" ? ES_PATH : EN_PATH;
}
