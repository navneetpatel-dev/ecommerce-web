"use client";

import { useCallback, useState } from "react";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import type { ProductDetail } from "@/shared/api/types";
import { productsApi } from "../../api/listing/products.api";
import { keepsLastItem } from "../../utils/product-editor/listingRules";

export const ALL_PRODUCT_VARIANTS = "__all__";

/** Manages existing product images in Edit Product: list, add, replace, delete, set primary. */
export function useProductEditImages(product: ProductDetail | null) {
  const productId = product?.id ?? "";
  const [freshProduct, setFreshProduct] = useState<ProductDetail | null>(null);
  const [syncedId, setSyncedId] = useState(productId);
  const [variantId, setVariantId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  if (productId !== syncedId) {
    setSyncedId(productId);
    setFreshProduct(null);
    setError(null);
  }

  const active = freshProduct?.id === productId ? freshProduct : product;
  const images = active?.images ?? [];
  const variants = active?.variants ?? [];
  const status = active?.status ?? null;

  const reload = useCallback(async () => {
    if (!productId) return;
    const loaded = await productsApi.detail(productId);
    setFreshProduct(loaded);
    setError(null);
  }, [productId]);

  const runAction = async (busyKey: string, action: () => Promise<void>) => {
    if (!productId) return;
    setBusyId(busyKey);
    try {
      await action();
      await reload();
    } catch (err) {
      setError(getApiErrorMessage(err, LABELS.couldNotSaveProductImages));
    } finally {
      setBusyId(null);
    }
  };

  const onAddImage = (url: string) =>
    void runAction("new", async () => {
      await productsApi.addImage(productId, {
        url,
        ...(variantId ? { variantId } : {}),
        isPrimary: images.length === 0,
      });
    });

  const onReplaceImage = (imageId: string, url: string) =>
    void runAction(imageId, async () => {
      await productsApi.replaceImage(imageId, { url });
    });

  const onDeleteImage = (imageId: string) =>
    void runAction(imageId, async () => {
      await productsApi.deleteImage(imageId);
    });

  const onSetPrimary = (imageId: string) =>
    void runAction(imageId, async () => {
      await productsApi.setPrimaryImage(imageId);
    });

  const handleVariantFilter = (value: string) => {
    setVariantId(value === ALL_PRODUCT_VARIANTS ? "" : value);
  };

  return {
    productId,
    images,
    variants,
    variantId,
    error,
    busyId,
    keepsLast: keepsLastItem(status, images.length),
    onAddImage,
    onReplaceImage,
    onDeleteImage,
    onSetPrimary,
    handleVariantFilter,
  };
}
