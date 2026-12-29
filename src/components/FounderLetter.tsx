import { useCopy } from "../locale/useLocale";

export default function FounderLetter() {
  const { letter } = useCopy();

  return (
    <section id="letter" className="letter">
      <img className="letter__rose" src="/rose-outline.svg" alt="" />
      <div className="letter__inner">
        {letter.eyebrow ? (
          <span className="eyebrow eyebrow--ink">{letter.eyebrow}</span>
        ) : null}
        <p className="letter__quote">
          &quot;{letter.quoteBefore}
          <em>{letter.quoteEmphasis}</em>&quot;
        </p>
        <div className="letter__row">
          <p className="letter__body">{letter.body}</p>
          <div className="letter__sign">
            <p>{letter.sign}</p>
            <p className="eyebrow eyebrow--ink">{letter.role}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
