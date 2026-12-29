import Accent from "./Accent";
import GuideBuyButton from "./GuideBuyButton";
import { useLookInside } from "../hooks/useLookInside";
import { useCopy } from "../locale/useLocale";

export default function LookInside() {
  const { lookInside } = useCopy();
  const { pinRef, trackRef, counterRef } = useLookInside();

  return (
    <section id="inside" ref={pinRef} className="inside">
      <div className="inside__sticky">
        <div className="wrap inside__head">
          <h2 className="inside__title">
            {lookInside.titleLine1}
            <br />
            {lookInside.titleLine2.pre}
            <Accent tone="blush">{lookInside.titleLine2.accent}</Accent>
            {lookInside.titleLine2.post}
          </h2>
          <div className="inside__meta">
            <span className="eyebrow eyebrow--blush">{lookInside.eyebrow}</span>
            <span ref={counterRef} className="inside__counter">
              01 / 04
            </span>
          </div>
        </div>
        <div ref={trackRef} className="inside__track">
          {lookInside.pages.map((page) => (
            <figure className="inside__page" key={page.src}>
              <img src={page.src} alt={page.label} />
              <figcaption>
                <span>{page.label}</span>
                <span>
                  {lookInside.pagePrefix} {page.num}
                </span>
              </figcaption>
            </figure>
          ))}
          <div className="inside__more">
            <span className="eyebrow eyebrow--blush">{lookInside.moreEyebrow}</span>
            <div>
              <p>{lookInside.moreBody}</p>
              <GuideBuyButton source="pages" variant="on-dark" size="md">
                {lookInside.cta}
              </GuideBuyButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
