"use client";

import { LABELS } from "@/shared/constants/labels";
import { PRODUCT_STATUS } from "@/shared/constants/statuses";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { ProductRowActionsProps } from "../../types/products/ProductsTable-types";

/** Which of pause and resume a listing offers, and what each confirmation says. */
export function useListingPauseAction({
  product,
  onPause,
  onResume,
}: Pick<ProductRowActionsProps, "product" | "onPause" | "onResume">) {
  const names = { name: product.name };
  return {
    canPause: Boolean(onPause) && product.status === PRODUCT_STATUS.LIVE,
    canResume: Boolean(onResume) && product.status === PRODUCT_STATUS.PAUSED,
    pause: () => onPause?.(product),
    resume: () => onResume?.(product),
    pauseTitle: formatLabel(LABELS.pauseListingTitle, names),
    resumeTitle: formatLabel(LABELS.resumeListingTitle, names),
  };
}
