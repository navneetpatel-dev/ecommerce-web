"use client";

import Link from "next/link";
import { cn } from "@/shared/utils/dom/cn";
import type { ProductListItem } from "@/shared/api/types";
import { VendorStrip } from "@/shared/components/orders/VendorStrip.component";
import { RatingStars } from "@/shared/components/display/RatingStars.component";
import { PATHS } from "@/shared/constants/paths/paths";
import { LABELS } from "@/shared/constants/labels";
import { MoneyAmount } from "@/shared/components/display/MoneyAmount.component";
import { CashbackOfferBadge } from "@/features/cashback";
import { CARD_DETAILS_STYLES } from "../../../styles/card/cardDetails.styles";

interface CardDetailsProps {
  product: ProductListItem;
  /** GST-inclusive price the customer pays. */
  price: number;
  showMrp: boolean;
}

export function CardDetails({ product, price, showMrp }: CardDetailsProps) {
  return (
    <div className={CARD_DETAILS_STYLES.root}>
      <div className={CARD_DETAILS_STYLES.shopRow}>
        <VendorStrip vendor={product.vendor} size="sm" />
      </div>
      <Link href={PATHS.product(product.slug)}>
        <h3 className={CARD_DETAILS_STYLES.title}>{product.name}</h3>
      </Link>
      <div className={CARD_DETAILS_STYLES.priceRow}>
        {product.hasPriceRange ? (
          <span className={CARD_DETAILS_STYLES.priceFrom}>
            {product.fromPriceUnavailable
              ? LABELS.priceFromAllOptions
              : LABELS.priceFrom}
          </span>
        ) : null}
        <span className={CARD_DETAILS_STYLES.basePrice}>
          <MoneyAmount value={price} />
        </span>
        {showMrp && (
          <span
            className={cn(
              CARD_DETAILS_STYLES.compareAtPrice,
              product.hasPriceRange && CARD_DETAILS_STYLES.hiddenOnPhones,
            )}
          >
            <MoneyAmount value={product.compareAtPrice} />
          </span>
        )}
      </div>
      <div className={CARD_DETAILS_STYLES.extraRow}>
        <CashbackOfferBadge categoryId={product.categoryId} />
      </div>
      <div className={CARD_DETAILS_STYLES.extraRow}>
        <RatingStars
          value={product.avgRating}
          count={product.reviewCount}
          size="sm"
        />
      </div>
    </div>
  );
}
