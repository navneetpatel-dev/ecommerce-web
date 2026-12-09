"use client";

import { useMobileRailHeight } from "@/shared/hooks/ui/useMobileRailHeight.hook";
import { PurchaseActions } from "./PurchaseActions.component";
import type { ProductCartControl } from "../../../types/detail/types";
import { MoneyAmount } from "@/shared/components/display/MoneyAmount.component";
import { PRODUCT_DETAIL_CONTENT_STYLES } from "../../../styles/detail/productDetailContent.styles";

interface StickyAddToCartBarProps {
  visible: boolean;
  productName: string;
  displayPrice: number;
  addDisabled: boolean;
  addToCartHint: string;
  addLabel: string;
  isAddingToCart?: boolean;
  cartControl?: ProductCartControl;
  onAddToCart?: () => void;
}

export function StickyAddToCartBar({
  visible,
  productName,
  displayPrice,
  addDisabled,
  addToCartHint,
  addLabel,
  isAddingToCart,
  cartControl,
  onAddToCart,
}: StickyAddToCartBarProps) {
  const railRef = useMobileRailHeight("purchase");
  if (!visible) return null;

  return (
    <div
      ref={railRef}
      data-sticky-purchase-bar
      className={PRODUCT_DETAIL_CONTENT_STYLES.stickyBarRoot}
    >
      <div className={PRODUCT_DETAIL_CONTENT_STYLES.stickyBarRow}>
        <div className={PRODUCT_DETAIL_CONTENT_STYLES.stickyBarInfo}>
          <p className={PRODUCT_DETAIL_CONTENT_STYLES.stickyBarTitle}>
            {productName}
          </p>
          <p className={PRODUCT_DETAIL_CONTENT_STYLES.stickyBarPrice}>
            <MoneyAmount value={displayPrice} />
          </p>
        </div>
        <PurchaseActions
          className={PRODUCT_DETAIL_CONTENT_STYLES.stickyBarActionSlot}
          cartControl={cartControl}
          addDisabled={addDisabled}
          addToCartHint={addToCartHint}
          addToCartLabel={addLabel}
          isAddingToCart={isAddingToCart}
          onAddToCart={onAddToCart}
        />
      </div>
    </div>
  );
}
