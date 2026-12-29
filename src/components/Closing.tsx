import Accent from "./Accent";
import GuideBuyButton from "./GuideBuyButton";
import { useCopy } from "../locale/useLocale";

export default function Closing() {
  const { closing } = useCopy();

  return (
    <section className="close">
      <div className="wrap">
        <h2 className="close__title">
          {closing.titleLine1}
          <br />
          {closing.titleLine2.pre}
          <Accent tone="blush">{closing.titleLine2.accent}</Accent>
          {closing.titleLine2.post}
        </h2>
        <div className="close__row">
          <p>{closing.lede}</p>
          <GuideBuyButton source="final-cta" variant="on-dark" size="lg">
            {closing.cta}
          </GuideBuyButton>
        </div>
        <footer className="footer">
          <span className="footer__brand">{closing.wordmark}</span>
          <div className="footer__links">
            {closing.links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <p className="footer__legal">{closing.legal}</p>
        </footer>
      </div>
    </section>
  );
}
