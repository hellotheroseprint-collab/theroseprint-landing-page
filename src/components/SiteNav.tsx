import GuideBuyButton from "./GuideBuyButton";
import { EN_PATH, ES_PATH } from "../config/locale";
import { saveLocalePreference } from "../locale/geoLocale";
import { useLocale } from "../locale/useLocale";

export default function SiteNav() {
  const { copy, locale } = useLocale();
  const { nav } = copy;

  return (
    <nav className="nav" aria-label={nav.ariaLabel}>
      <div className="nav__bar">
        <a href="#top" className="nav__brand">
          <img className="nav__mark" src="/rose-solid.svg" alt="" />
          <span className="nav__wordmark">{nav.wordmark}</span>
        </a>
        <div className="nav__links">
          {nav.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="nav__lang" role="group" aria-label={nav.langAriaLabel}>
          <a
            href={EN_PATH}
            hrefLang="en"
            lang="en"
            aria-current={locale === "en" ? "page" : undefined}
            onClick={() => saveLocalePreference("en")}
          >
            {nav.langEn}
          </a>
          <span className="nav__lang-sep" aria-hidden="true">
            /
          </span>
          <a
            href={ES_PATH}
            hrefLang="es"
            lang="es"
            aria-current={locale === "es" ? "page" : undefined}
            onClick={() => saveLocalePreference("es")}
          >
            {nav.langEs}
          </a>
        </div>
        <GuideBuyButton source="nav" size="sm">
          {nav.cta}
        </GuideBuyButton>
      </div>
    </nav>
  );
}
