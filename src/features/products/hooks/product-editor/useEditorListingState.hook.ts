"use client";

import type { ProductDetail } from "@/shared/api/types";
import type { ProductListingFormValues } from "../../schemas/listing-form/products.schema";
import { reviewFieldNotes } from "../../utils/product-editor/reviewNotes";
import { useListingReview } from "./useListingReview.hook";
import { useProductPricingLock } from "./useProductPricingLock.hook";

/**
 * What a saved listing's state means for its form (`product` is null while creating): whether
 * pricing is locked or goes back for approval, and whether the price comes from the variants.
 */
export function useEditorListingState(
  product: ProductDetail | null,
  values: ProductListingFormValues,
) {
  const pricing = useProductPricingLock(product);
  const listingReview = useListingReview(product);
  const review = {
    notice: listingReview.notice,
    reviewOption: listingReview.reviewOption,
    fieldNotes:
      product && listingReview.applies ? reviewFieldNotes(product, values) : {},
    confirm: listingReview.confirm,
  };
  // With variants the product's price is the lowest of theirs, and the API refuses another.
  const priceFromVariants = Boolean(product?.variants?.length);

  return { pricing, listingReview, review, priceFromVariants };
}
