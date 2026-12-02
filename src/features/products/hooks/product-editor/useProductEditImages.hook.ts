"use client";

import { useCallback, useEffect, useState } from "react";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import type { ProductDetail } from "@/shared/api/types";
import { productsApi } from "../../api/listing/products.api";
import { keepsLastItem } from "../../utils/product-editor/listingRules";

export const ALL_PRODUCT_VARIANTS = "__all__";

interface UseProductEditImagesOptions {
  product?: ProductDetail | null;
  productId?: string;
  open?: boolean;
  onChanged?: (updated?: ProductDetail) => void;
}

/** Manages product images: list, add, replace, reassign variant, delete, set primary. */
export function useProductEditImages({
  product = null,
  productId: explicitId,
  open = true,
  onChanged,
}: UseProductEditImagesOptions) {
  const productId = explicitId ?? product?.id ?? "";
  const [freshProduct, setFreshProduct] = useState<ProductDetail | null>(null);
  const [syncedKey, setSyncedKey] = useState(`${productId}:${open}`);
  const [loading, setLoading] = useState(() =>
    Boolean(explicitId && !product && open),
  );
  const [variantId, setVariantId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const key = `${productId}:${open}`;
  if (key !== syncedKey) {
    setSyncedKey(key);
    setFreshProduct(null);
    setError(null);
    setLoading(Boolean(explicitId && !product && open));
  }

  const reload = useCallback(async () => {
    if (!productId) return undefined;
    try {
      const loaded = await productsApi.detail(productId);
      setFreshProduct(loaded);
      setError(null);
      return loaded;
    } catch (err) {
      setError(getApiErrorMessage(err, LABELS.couldNotLoadProduct));
      return undefined;
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    if (!explicitId || product || !open) return;
    let cancelled = false;
    productsApi
      .detail(explicitId)
      .then((loaded) => {
        if (cancelled) return;
        setFreshProduct(loaded);
        setError(null);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(getApiErrorMessage(err, LABELS.couldNotLoadProduct));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [explicitId, product, open]);

  const active = freshProduct?.id === productId ? freshProduct : product;
  const images = active?.images ?? [];
  const variants = active?.variants ?? [];
  const status = active?.status ?? null;

  const runAction = async (busyKey: string, action: () => Promise<void>) => {
    if (!productId) return;
    setBusyId(busyKey);
    try {
      await action();
      const loaded = await reload();
      onChanged?.(loaded);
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

  const onAssignVariant = (imageId: string, nextVariantId: string | null) =>
    void runAction(imageId, async () => {
      await productsApi.replaceImage(imageId, { variantId: nextVariantId });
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
    loading,
    variantId,
    error,
    busyId,
    keepsLast: keepsLastItem(status, images.length),
    onAddImage,
    onReplaceImage,
    onAssignVariant,
    onDeleteImage,
    onSetPrimary,
    handleVariantFilter,
  };
}
