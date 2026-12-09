import { LABELS } from "@/shared/constants/labels";

export function getAddToCartLabel({
  needsOptionSelection,
  variantUnavailable,
  displayStock,
}: {
  needsOptionSelection: boolean;
  variantUnavailable: boolean;
  displayStock: number;
}): string {
  return needsOptionSelection
    ? LABELS.selectOptions
    : variantUnavailable
      ? LABELS.notAvailable
      : displayStock === 0
        ? LABELS.outOfStock
        : LABELS.addToCart;
}

export function getAddToCartHint({
  needsOptionSelection,
  variantUnavailable,
  displayStock,
  deliveryBlocked,
  isAddingToCart,
}: {
  needsOptionSelection: boolean;
  variantUnavailable: boolean;
  displayStock: number;
  deliveryBlocked: boolean;
  isAddingToCart?: boolean;
}): string {
  return needsOptionSelection
    ? LABELS.selectOptionsHint
    : variantUnavailable
      ? LABELS.variantUnavailableHint
      : displayStock === 0
        ? LABELS.outOfStockHint
        : deliveryBlocked
          ? LABELS.deliveryNotServiceable
          : isAddingToCart
            ? LABELS.addingToCart
            : "";
}
