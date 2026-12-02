"use client";

import { useState, useMemo } from "react";
import { useUrlTabState } from "@/shared/hooks/navigation/useUrlTabState.hook";
import { LABELS } from "@/shared/constants/labels";
import { cartLineQuantityMax } from "@/shared/constants/cart/cart";
import { WARRANTY_TYPE } from "@/shared/constants/statuses";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { resolveVariantPricing } from "../../utils/detail/variantPricing";
import { DETAIL_TABS } from "../../utils/detail/detailTabs";
import {
  getAddToCartHint,
  getAddToCartLabel,
  getQuantityDisabledHint,
  getStickyAddLabel,
} from "../../constants/detail/labels";
import type { ProductDetailContentProps } from "../../types/detail/types";

interface UseProductDetailContentParams {
  product: ProductDetailContentProps["product"];
  variantSelection: ProductDetailContentProps["variantSelection"];
  maxQuantity?: number;
  canAddToCart?: boolean;
  needsOptionSelection?: boolean;
  variantUnavailable?: boolean;
  isAddingToCart?: boolean;
  showStickyBar?: boolean;
  /** A preview inside a dialog: the page must not touch the URL (the dialog is kept open by it). */
  preview?: boolean;
}

export function useProductDetailContent({
  product,
  variantSelection,
  maxQuantity,
  canAddToCart = true,
  needsOptionSelection = false,
  variantUnavailable = false,
  isAddingToCart = false,
  showStickyBar = false,
  preview = false,
}: UseProductDetailContentParams) {
  const [deliveryBlocked, setDeliveryBlocked] = useState(false);
  // In the URL (`?tab=reviews`): Back from "View all reviews" lands on the same tab.
  const urlTab = useUrlTabState(DETAIL_TABS, "description");
  const localTab = useState<string>("description");
  // A preview opened from the product dialog keeps its tab in memory: changing the URL there would
  // drop the `create`/`edit` parameters that keep that dialog open.
  const [detailTab, setDetailTab] = preview ? localTab : urlTab;

  const {
    resolvedVariant,
    displayPrice,
    displayStock,
    taxInclusiveEstimate,
    showMrp,
    discountPercent,
  } = useMemo(
    () => resolveVariantPricing(product, variantSelection),
    [product, variantSelection],
  );

  const quantityMax = maxQuantity ?? cartLineQuantityMax(displayStock);
  // A real choice with nothing left: offer Notify me instead of a dead Add button.
  const isSoldOut =
    !needsOptionSelection && !variantUnavailable && displayStock === 0;
  const purchaseBlocked = Boolean(
    !canAddToCart || deliveryBlocked || resolvedVariant?.aboveMrp,
  );
  const addDisabled = Boolean(purchaseBlocked || isAddingToCart);
  const quantityDisabled = purchaseBlocked;

  const quantityDisabledHint = getQuantityDisabledHint({
    needsOptionSelection,
    variantUnavailable,
    canAddToCart,
  });

  const reviewCount = product.reviewCount ?? 0;
  const avgRating = product.avgRating ?? 0;
  const formattedPrice = formatInr(displayPrice);
  const compareAtPrice = product.compareAtPrice ?? null;

  const warrantyTypeLabel =
    product.displayWarrantyType === WARRANTY_TYPE.SELLER
      ? LABELS.warrantySeller
      : LABELS.warrantyManufacturer;

  const sellerScore =
    product.vendorPerformanceScore ?? product.vendor?.performanceScore ?? null;

  const categoryName = product.category?.name ?? product.categoryName ?? null;

  const addToCartLabel = getAddToCartLabel({
    needsOptionSelection,
    variantUnavailable,
    displayStock,
  });

  const stickyAddLabel = getStickyAddLabel(
    needsOptionSelection,
    variantUnavailable,
    formattedPrice,
  );

  const addToCartHint = getAddToCartHint({
    needsOptionSelection,
    variantUnavailable,
    displayStock,
    deliveryBlocked,
    isAddingToCart,
  });

  const isStickyBarVisible =
    showStickyBar &&
    !resolvedVariant?.aboveMrp &&
    (displayStock > 0 || needsOptionSelection || variantUnavailable);

  const handleReviewsClick = () => setDetailTab("reviews");

  return {
    deliveryBlocked,
    setDeliveryBlocked,
    detailTab,
    setDetailTab,
    displayStock,
    quantityMax,
    addDisabled,
    isSoldOut,
    quantityDisabled,
    quantityDisabledHint,
    reviewCount,
    avgRating,
    displayPrice,
    formattedPrice,
    compareAtPrice,
    showMrp,
    discountPercent,
    taxInclusiveEstimate,
    resolvedVariant,
    warrantyTypeLabel,
    sellerScore,
    categoryName,
    addToCartLabel,
    stickyAddLabel,
    addToCartHint,
    isStickyBarVisible,
    handleReviewsClick,
  };
}
