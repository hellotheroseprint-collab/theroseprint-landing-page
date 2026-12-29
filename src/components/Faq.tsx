import Accent from "./Accent";
import { useCopy } from "../locale/useLocale";

export default function Faq() {
  const { faq } = useCopy();

  return (
    <section id="faq" className="faq">
      <div className="wrap faq__grid">
        <div className="faq__intro">
          <h2>
            {faq.title.pre}
            <Accent>{faq.title.accent}</Accent>
            {faq.title.post}
          </h2>
          <p>
            {faq.intro} <a href={`mailto:${faq.mail}`}>{faq.mail}</a>
          </p>
        </div>
        <div className="faq__list">
          {faq.items.map((item) => (
            <details key={item.q} className="faq__item">
              <summary>
                <span>{item.q}</span>
                <span className="faq__sign" aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
