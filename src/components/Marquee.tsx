import { useCopy } from "../locale/useLocale";

export default function Marquee() {
  const { marquee } = useCopy();
  const loop = [...marquee, ...marquee];

  return (
    <>
      <p className="sr-only">{marquee.join(". ")}.</p>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {loop.map((item, index) => (
            <span className="marquee__item" key={`${item}-${index}`}>
              <span>{item}</span>
              <img src="/rose-solid.svg" alt="" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
