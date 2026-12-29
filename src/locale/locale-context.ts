import { createContext } from "react";
import type { LandingCopy, Locale } from "../config/copy";

export type LocaleContextValue = {
  locale: Locale;
  copy: LandingCopy;
};

export const LocaleContext = createContext<LocaleContextValue | null>(null);
