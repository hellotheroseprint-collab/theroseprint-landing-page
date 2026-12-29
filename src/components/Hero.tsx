import type { RefObject } from "react";
import Accent from "./Accent";
import BookCover from "./BookCover";
import GuideBuyButton from "./GuideBuyButton";
import { useCopy } from "../locale/useLocale";

type HeroProps = {
  slotRef: RefObject<HTMLDivElement | null>;
  imgRef: RefObject<HTMLDivElement | null>;
};

export default function Hero({ slotRef, imgRef }: HeroProps) {
  const { hero, start } = useCopy();

  return (
    <section id="top" className="hero">
      <div className="hero__grain" aria-hidden="true" />
      <div className="wrap hero__top hero__fade">
        <span>{hero.eyebrow}</span>
        <span>{hero.edition}</span>
      </div>
      <div className="wrap hero__mid">
        <h1 className="hero__title hero__fade">
          <span className="hero__line">{hero.titleLine1}</span>
          <span className="hero__line hero__line--end">
            {hero.titleLine2.pre}
            <Accent>{hero.titleLine2.accent}</Accent>
            {hero.titleLine2.post}
          </span>
        </h1>
        <div ref={slotRef} className="hero__slot">
          <div
            ref={imgRef}
            className="hero__still"
            role="img"
            aria-label={hero.coverAlt}
          >
            <BookCover />
          </div>
        </div>
      </div>
      <div className="wrap hero__bottom hero__fade">
        <p className="hero__lede">{hero.lede}</p>
        <div className="hero__offer">
          <div className="hero__price">
            <span className="hero__amount">{start.priceLabel}</span>
            <span className="hero__note">{hero.priceNote}</span>
          </div>
          <GuideBuyButton source="hero" size="lg">
            {hero.cta}
          </GuideBuyButton>
        </div>
      </div>
    </section>
  );
}
