"use client";

import { useRefreshCatalog } from "./useRefreshCatalog.hook";

import { useCallback, useState } from "react";
import type { ProductDetail } from "@/shared/api/types";
import { productsApi } from "../../api/listing/products.api";
import type { VariantDraftErrors } from "../../utils/product-editor/variantDrafts";
import { draftOf } from "../../utils/product-editor/variantEdits";
import { useVariantSaves } from "./useVariantSaves.hook";
import { useProductPricingLock } from "./useProductPricingLock.hook";
import { useListingReview } from "./useListingReview.hook";
import { usePriceChangeReason } from "./usePriceChangeReason.hook";
import { useVariantRows } from "./useVariantRows.hook";
import { useVariantAction } from "./useVariantAction.hook";
import { useVariantProductLoad } from "./useVariantProductLoad.hook";

interface Options {
  productId: string;
  open: boolean;
  onChanged?: () => void;
}

/** Loads a product's variants and saves, adds and removes them one at a time. */
export function useProductVariantsDialog({
  productId,
  open,
  onChanged,
}: Options) {
  const refreshCatalog = useRefreshCatalog();
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const {
    rows,
    setRows,
    newRows,
    setNewRows,
    patchExisting,
    patchNew,
    discardNew,
    addNewRow,
  } = useVariantRows();
  const [rowErrors, setRowErrors] = useState<
    Record<string, VariantDraftErrors>
  >({});
  const changeReasonField = usePriceChangeReason();
  const [error, setError] = useState<string | null>(null);
  const pricing = useProductPricingLock(product);
  const listingReview = useListingReview(product);

  const showProduct = useCallback(
    (loaded: ProductDetail) => {
      setProduct(loaded);
      setRows(loaded.variants.map(draftOf));
      setNewRows([]);
      setError(null);
    },
    [setRows, setNewRows],
  );
  const { loading, reload } = useVariantProductLoad({
    productId,
    open,
    onLoaded: showProduct,
    onError: setError,
  });

  const { busyKey, run } = useVariantAction(setError, async () => {
    changeReasonField.reset();
    await reload();
    refreshCatalog();
    onChanged?.();
  });

  const { saveExisting, saveNew } = useVariantSaves({
    productId,
    product,
    rows,
    newRows,
    reasonRequired: pricing.reasonRequired,
    reasonField: changeReasonField,
    review: listingReview,
    setRowErrors,
    run,
  });

  const removeExisting = (key: string) =>
    void run(key, () => productsApi.deleteVariant(key));

  return {
    product,
    rows,
    newRows,
    rowErrors,
    reason: changeReasonField.value,
    reasonError: changeReasonField.error,
    handleReasonChange: changeReasonField.onChange,
    error,
    busyKey,
    loading,
    pricing,
    review: {
      notice: listingReview.notice,
      reviewOption: listingReview.reviewOption,
      confirm: listingReview.confirm,
    },
    saveExisting,
    saveNew,
    removeExisting,
    patchExisting,
    patchNew,
    discardNew,
    addNewRow,
  };
}
