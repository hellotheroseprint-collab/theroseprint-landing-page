import { enCopy } from "./en";
import { esCopy } from "./es";
import type { LandingCopy, Locale } from "./types";

export type { AccentWord, LandingCopy, Locale } from "./types";

export function getCopy(locale: Locale): LandingCopy {
  return locale === "es" ? esCopy : enCopy;
}
