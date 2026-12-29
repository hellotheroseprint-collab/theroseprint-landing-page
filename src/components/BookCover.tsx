import { useLocale } from "../locale/useLocale";

type BookCoverProps = {
  alt?: string;
  shadow?: "hero" | "thumb" | "card";
};

export default function BookCover({ alt = "", shadow = "hero" }: BookCoverProps) {
  const { locale } = useLocale();
  const src =
    locale === "es" ? "/guide/es/preview-cover.png" : "/guide/preview-cover.png";

  return (
    <div className={`book book--${shadow}`}>
      <div className="book__edge" />
      <img
        className="book__cover"
        src={src}
        alt={alt}
      />
      <div className="book__spine" />
      <div className="book__gloss" />
    </div>
  );
}
