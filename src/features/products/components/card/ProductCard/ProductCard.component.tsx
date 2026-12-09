"use client";

import { Checkbox } from "@/shared/components/ui/checkbox";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { CardControls } from "./CardControls.component";
import { CardDetails } from "./CardDetails.component";
import { CardMedia } from "./CardMedia.component";
import { useProductCard } from "../../../hooks/card/useProductCardPresentation.hook";
import { PRODUCT_CARD_STYLES } from "../../../styles/card/productCard.styles";
import type { ProductCardProps } from "../../../types/card/types";

export function ProductCard({
  product,
  priceNote,
  quickAddLabel = LABELS.quickAdd,
  showWishlist = true,
  showQuickAdd = true,
  compareMode = false,
  isCompared = false,
  compareAtLimit = false,
  isWishlisted = false,
  isAddingToCart = false,
  cartQuantity = 0,
  maxQuantity = 99,
  showMrp = false,
  discountPercent = 0,
  onPrefetch,
  onToggleWishlist,
  onAddToCart,
  onQuantityChange,
  onToggleCompare,
}: ProductCardProps) {
  const {
    price,
    imageUnavailable,
    handleUnavailableChange,
    inCart,
    canQuickAdd,
    handleCompareCheckedChange,
    compareMaxHint,
  } = useProductCard({
    product,
    showQuickAdd,
    cartQuantity,
    compareAtLimit,
    isCompared,
    onToggleCompare,
  });

  return (
    <article aria-label={product.name} className={PRODUCT_CARD_STYLES.root}>
      <CardMedia
        product={product}
        imageUnavailable={imageUnavailable}
        onUnavailableChange={handleUnavailableChange}
        showWishlist={showWishlist}
        isWishlisted={isWishlisted}
        canQuickAdd={canQuickAdd}
        inCart={inCart}
        isAddingToCart={isAddingToCart}
        cartQuantity={cartQuantity}
        maxQuantity={maxQuantity}
        quickAddLabel={quickAddLabel}
        discountPercent={showMrp ? discountPercent : 0}
        onPrefetch={onPrefetch}
        onToggleWishlist={onToggleWishlist}
        onAddToCart={onAddToCart}
        onQuantityChange={onQuantityChange}
      />

      <CardDetails
        product={product}
        price={price}
        showMrp={showMrp}
        priceNote={priceNote}
      />

      {/* Kept for a product that cannot be quick-added, so its card is no shorter. */}
      {showQuickAdd && (
        <div className={PRODUCT_CARD_STYLES.mobileControlsWrapper}>
          {canQuickAdd ? (
            <CardControls
              inCart={inCart}
              isAddingToCart={isAddingToCart}
              cartQuantity={cartQuantity}
              maxQuantity={maxQuantity}
              quickAddLabel={quickAddLabel}
              onAddToCart={onAddToCart}
              onQuantityChange={onQuantityChange}
            />
          ) : null}
        </div>
      )}

      {compareMode && (
        <DisabledActionHint
          disabled={compareAtLimit && !isCompared}
          message={compareMaxHint}
          className={PRODUCT_CARD_STYLES.compareHint}
          block
        >
          <label className={PRODUCT_CARD_STYLES.compareLabel}>
            <Checkbox
              checked={isCompared}
              disabled={compareAtLimit && !isCompared}
              onCheckedChange={handleCompareCheckedChange}
              aria-label={formatLabel(LABELS.compareOptionAria, {
                name: product.name,
              })}
            />
            {LABELS.compare}
          </label>
        </DisabledActionHint>
      )}
    </article>
  );
}
