import { useEffect, type ReactNode } from "react";
import { getCopy, type LandingCopy } from "../config/copy";
import { getLocale } from "../config/locale";
import { LocaleContext } from "./locale-context";

function applyDocumentCopy(copy: LandingCopy) {
  document.documentElement.lang = copy.htmlLang;
  document.title = copy.meta.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute("content", content);
  };

  setMeta('meta[name="description"]', copy.meta.description);
  setMeta('meta[property="og:title"]', copy.meta.ogTitle);
  setMeta('meta[property="og:description"]', copy.meta.ogDescription);
  setMeta('meta[property="og:url"]', copy.meta.ogUrl);
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = getLocale();
  const copy = getCopy(locale);

  useEffect(() => {
    applyDocumentCopy(copy);
  }, [copy]);

  return (
    <LocaleContext.Provider value={{ locale, copy }}>
      {children}
    </LocaleContext.Provider>
  );
}
