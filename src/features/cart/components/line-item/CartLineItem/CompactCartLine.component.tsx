"use client";

import Link from "next/link";
import { PATHS } from "@/shared/constants/paths/paths";
import { QuantitySelector } from "@/shared/components/QuantitySelector/QuantitySelector.component";
import { PreviewableMediaImage } from "@/shared/components/ImageGallery/PreviewableMediaImage.component";
import { InlineAmountSkeleton } from "@/shared/components/Skeletons/InlineAmountSkeleton.component";
import { VendorStrip } from "@/shared/components/orders/VendorStrip.component";
import { Badge } from "@/shared/components/ui/badge";
import { MAX_CART_LINE_QUANTITY } from "@/shared/constants/cart/cart";
import { LABELS } from "@/shared/constants/labels";
import { cn } from "@/shared/utils/dom/cn";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { CartItem } from "@/shared/api/types";
import { RemoveLineButton } from "./cartLineShared.component";
import { SetToAvailableButton } from "./SetToAvailableButton.component";
import { useCartLineViewModel } from "../../../hooks/line-item/useCartLineViewModel.hook";
import { cartLineStyles as styles } from "../../../styles/line-item/cartLine.styles";

interface CompactCartLineProps {
  item: CartItem;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  /** Cart request failed — the amount is missing for good, not mid-refresh. */
  amountsUnavailable?: boolean;
  disabled?: boolean;
  showVendor?: boolean;
}

export function CompactCartLine(props: CompactCartLineProps) {
  const {
    item,
    onUpdateQuantity,
    onRemoveItem,
    amountsUnavailable = false,
    disabled = false,
    showVendor = false,
  } = props;

  const {
    available,
    attrs,
    linePending,
    lineTotal,
    unavailableReasonText,
    priceChangeText,
    priceChangeDirection,
    setToAvailableLabel,
    handleQuantityChange,
    handleSetToAvailable,
  } = useCartLineViewModel({ item, onUpdateQuantity });

  const isPendingOrNull = linePending || lineTotal == null;
  const removeButton = (
    <RemoveLineButton
      item={item}
      className={styles.compactRemoveButton}
      onRemoveItem={onRemoveItem}
      disabled={disabled}
    />
  );

  return (
    <>
      {showVendor && (
        <div className={styles.compactVendorHeader}>
          <VendorStrip vendor={item.product.vendor} />
          {removeButton}
        </div>
      )}
      <div className={styles.compactRoot(available)}>
        <div className={styles.compactImageWrapper(available)}>
          <PreviewableMediaImage
            src={item.product.imageUrl}
            alt={item.product.name}
            sizes="(max-width: 639px) 48px, 56px"
            imageClassName="object-cover"
          />
        </div>

        <div className={styles.compactGrid}>
          <div
            className={cn(
              styles.compactProduct,
              showVendor && styles.compactProductWithVendor,
            )}
          >
            <Link
              href={PATHS.product(item.product.slug, item.variantId)}
              className={styles.compactTitle}
            >
              {item.product.name}
            </Link>
            {attrs && <p className={styles.fullAttributes}>{attrs}</p>}
          </div>

          {!showVendor && removeButton}

          <div className={styles.compactPurchaseRow}>
            {available ? (
              <p className={styles.compactAmount(isPendingOrNull)}>
                {lineTotal != null && !linePending ? (
                  <>{formatInr(lineTotal)}</>
                ) : amountsUnavailable ? (
                  LABELS.amountUnavailable
                ) : (
                  <InlineAmountSkeleton className={styles.compactSkeleton} />
                )}
              </p>
            ) : (
              <Badge variant="destructive" className={styles.compactBadge}>
                {unavailableReasonText}
              </Badge>
            )}

            {available ? (
              <div className={styles.compactQuantity}>
                <QuantitySelector
                  value={item.quantity}
                  onChange={handleQuantityChange}
                  min={1}
                  max={item.maxQuantity ?? MAX_CART_LINE_QUANTITY}
                  disabled={disabled}
                  disabledHint={LABELS.cartUpdatingActionHint}
                  controlClassName={styles.compactQuantityControl}
                  valueClassName={styles.compactQuantityValue}
                />
              </div>
            ) : setToAvailableLabel ? (
              <SetToAvailableButton
                label={setToAvailableLabel}
                onClick={handleSetToAvailable}
                disabled={disabled}
                className={styles.setToAvailable}
              />
            ) : (
              <span />
            )}
          </div>
          {available && priceChangeText ? (
            <p
              className={cn(
                styles.compactPriceChange,
                styles.priceChangeTone(priceChangeDirection),
              )}
            >
              {priceChangeText}
            </p>
          ) : null}
        </div>
      </div>
    </>
  );
}
