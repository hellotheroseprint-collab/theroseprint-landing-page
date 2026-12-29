import Accent from "./Accent";
import { useCopy } from "../locale/useLocale";

export default function Manifesto() {
  const { manifesto } = useCopy();

  return (
    <section className="manifesto">
      <div className="wrap">
        <h2 className="manifesto__title">
          {manifesto.before}
          <Accent>{manifesto.accent}</Accent>
          {manifesto.after}
        </h2>
        <div className="stats">
          {manifesto.stats.map((stat) => (
            <div className="stats__item" key={stat.n}>
              <span className="stats__num">{stat.n}</span>
              <span className="stats__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
