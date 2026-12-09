import { Button } from "@/shared/components/ui/button";
import { ProductCartCounter } from "./ProductCartCounter.component";
import type { ProductCartControl } from "../../../types/detail/types";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { PRODUCT_DETAIL_CONTENT_STYLES } from "../../../styles/detail/productDetailContent.styles";

interface PurchaseActionsProps {
  className: string;
  addDisabled: boolean;
  addToCartHint: string;
  addToCartLabel: string;
  isAddingToCart?: boolean;
  cartControl?: ProductCartControl;
  onAddToCart?: () => void;
}

export function PurchaseActions({
  className,
  addDisabled,
  addToCartHint,
  addToCartLabel,
  isAddingToCart,
  cartControl,
  onAddToCart,
}: PurchaseActionsProps) {
  return (
    <div className={className}>
      {cartControl ? (
        <ProductCartCounter
          control={cartControl}
          increaseDisabled={addDisabled}
        />
      ) : (
        <DisabledActionHint
          disabled={addDisabled}
          message={addToCartHint}
          block
        >
          <Button
            className={PRODUCT_DETAIL_CONTENT_STYLES.addToCartButton}
            disabled={addDisabled}
            onClick={onAddToCart}
            loading={isAddingToCart}
          >
            {addToCartLabel}
          </Button>
        </DisabledActionHint>
      )}
    </div>
  );
}
