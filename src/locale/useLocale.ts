import { useContext } from "react";
import type { LandingCopy } from "../config/copy";
import { LocaleContext, type LocaleContextValue } from "./locale-context";

export function useLocale(): LocaleContextValue {
  const value = useContext(LocaleContext);
  if (!value) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return value;
}

export function useCopy(): LandingCopy {
  return useLocale().copy;
}
