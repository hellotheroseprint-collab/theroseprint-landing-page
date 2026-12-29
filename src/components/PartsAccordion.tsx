import { useState } from "react";
import Accent from "./Accent";
import { useCopy } from "../locale/useLocale";

export default function PartsAccordion() {
  const { parts } = useCopy();
  const [open, setOpen] = useState(0);

  return (
    <section id="parts" className="parts">
      <div className="wrap">
        <div className="parts__head">
          <span className="eyebrow">{parts.eyebrow}</span>
          <span className="parts__helper">{parts.helper}</span>
        </div>
        <div className="parts__list">
          {parts.items.map((part, index) => {
            const expanded = open === index;
            const panelId = `part-${part.id}`;
            return (
              <div className="parts__row" key={part.id}>
                <button
                  type="button"
                  className="parts__toggle"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpen(expanded ? -1 : index)}
                >
                  <span className="parts__num">{part.num}</span>
                  <span className="parts__word">
                    {part.word.pre}
                    <Accent>{part.word.accent}</Accent>
                    {part.word.post}
                  </span>
                  <span className="parts__aside">
                    <span className="parts__range">
                      {parts.pagePrefix} {part.range}
                    </span>
                    <span className="parts__sign" aria-hidden="true">
                      {expanded ? "−" : "+"}
                    </span>
                  </span>
                </button>
                <div
                  id={panelId}
                  className="parts__panel"
                  role="region"
                  hidden={!expanded}
                >
                  <p>{part.blurb}</p>
                  <ul>
                    {part.chapters.map((chapter) => (
                      <li key={chapter.page + chapter.title}>
                        <span>{chapter.title}</span>
                        <span>{chapter.page}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
