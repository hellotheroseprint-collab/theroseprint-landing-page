import type { ReactNode } from "react";
import {
  freeGuideProductId,
  freeGuideUrl,
  guidePurchaseUrl,
  isPaidGuideCheckoutReady,
  paidGuideProductId,
  type GuideCtaSource,
} from "../config/guide";
import { track } from "../analytics/track";
import { useLocale } from "../locale/useLocale";

type GuideBuyButtonProps = {
  source: GuideCtaSource;
  product?: "paid" | "free";
  variant?: "primary" | "secondary" | "text" | "on-dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  children?: ReactNode;
};

function openPayhipOverlay(productId: string): boolean {
  const checkout = window.Payhip?.Checkout;
  if (!checkout) return false;

  if (typeof checkout.open === "function") {
    checkout.open({ product: productId });
    return true;
  }

  if (typeof checkout === "function") {
    checkout({ product: productId });
    return true;
  }

  return false;
}

export default function GuideBuyButton({
  source,
  product = "paid",
  variant = "primary",
  size = "lg",
  className = "",
  children,
}: GuideBuyButtonProps) {
  const { copy, locale } = useLocale();
  const { buy } = copy;
  const productId = paidGuideProductId(locale);
  const classes = [
    "guide-buy",
    `guide-buy--${variant}`,
    variant === "text" ? "" : `guide-buy--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (product === "free") {
    const freeProductId = freeGuideProductId(locale);
    return (
      <a
        href={freeGuideUrl(locale)}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          track("rp_free_guide_cta_click", { source });
          track("rp_payhip_click", {
            source,
            product: "free",
            product_id: freeProductId,
          });
        }}
      >
        {children ?? buy.freeFallback}
      </a>
    );
  }

  const label = children ?? buy.paidFallback;
  const href = guidePurchaseUrl(source, locale);
  const opensProductPage = source === "hero";

  if (!isPaidGuideCheckoutReady(locale) || !href) {
    if (variant === "text" || variant === "on-dark") {
      return (
        <a href="#guide" className={classes} onClick={() => track("rp_guide_cta_click", { source, ready: false })}>
          {label}
        </a>
      );
    }

    return (
      <button type="button" className={classes} disabled>
        {buy.checkoutSoon}
      </button>
    );
  }

  return (
    <a
      href={href}
      className={opensProductPage ? classes : `${classes} payhip-buy-button`}
      data-theme={opensProductPage ? undefined : "none"}
      data-product={opensProductPage ? undefined : productId}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        track("rp_guide_cta_click", { source, ready: true });
        track("rp_payhip_click", {
          source,
          product: "paid",
          product_id: productId,
        });
        if (
          !opensProductPage &&
          productId &&
          openPayhipOverlay(productId)
        ) {
          event.preventDefault();
        }
      }}
    >
      {label}
    </a>
  );
}
