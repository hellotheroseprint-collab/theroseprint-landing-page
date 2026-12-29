import type { RefObject } from "react";
import BookCover from "./BookCover";
import GuideBuyButton from "./GuideBuyButton";
import Accent from "./Accent";
import { useCopy } from "../locale/useLocale";

type StartCardsProps = {
  cardRef: RefObject<HTMLDivElement | null>;
};

export default function StartCards({ cardRef }: StartCardsProps) {
  const { start } = useCopy();

  return (
    <section id="start" className="start">
      <div className="wrap">
        <span className="eyebrow">{start.eyebrow}</span>
        <h2 className="start__title">
          {start.titleLine1.pre}
          <Accent>{start.titleLine1.accent}</Accent>
          {start.titleLine1.post}
          <br />
          {start.titleLine2}
        </h2>
        <div className="start__grid">
          <article id="free-guide" className="start__card start__card--free">
            <div className="start__head">
              <img
                className="start__calm"
                src="/guide/calm-kit-cover.jpg"
                alt=""
              />
              <div className="start__name">
                <span className="eyebrow eyebrow--muted">{start.calmKicker}</span>
                <h3>{start.calmTitle}</h3>
              </div>
              <span className="start__price">{start.calmPrice}</span>
            </div>
            <p className="start__lede">{start.calmLede}</p>
            <ul className="start__compare">
              {start.compareRows.map((row) => (
                <li key={row.label}>
                  <span>{row.label}</span>
                  <span className="start__value start__value--muted">{row.free}</span>
                </li>
              ))}
            </ul>
            <div className="start__cta">
              <GuideBuyButton
                source="free-section"
                product="free"
                variant="secondary"
                size="lg"
              >
                {start.calmCta}
              </GuideBuyButton>
            </div>
          </article>

          <article id="guide" className="start__card start__card--paid">
            <div className="start__head">
              <div ref={cardRef} className="start__book">
                <BookCover shadow="card" />
              </div>
              <div className="start__name">
                <span className="eyebrow">{start.blueprintKicker}</span>
                <h3>{start.blueprintTitle}</h3>
              </div>
              <span className="start__price">{start.priceLabel}</span>
            </div>
            <p className="start__lede">{start.blueprintLede}</p>
            <ul className="start__compare">
              {start.compareRows.map((row) => (
                <li key={row.label}>
                  <span>{row.label}</span>
                  <span className="start__value">{row.paid}</span>
                </li>
              ))}
            </ul>
            <div className="start__cta start__cta--paid">
              <GuideBuyButton source="compare" size="lg">
                {start.blueprintCta}
              </GuideBuyButton>
              <span className="start__secure">{start.payhipNote}</span>
            </div>
          </article>
        </div>
        <p className="start__note">{start.footnote}</p>
      </div>
    </section>
  );
}
