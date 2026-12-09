"use client";

import { useMemo } from "react";
import {
  useWishlist,
  useAddToWishlist,
  useRemoveFromWishlist,
} from "../../api/wishlist/wishlist.queries";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { useClientPagination } from "@/shared/hooks/pagination/useClientPagination.hook";
import { LABELS } from "@/shared/constants/labels";
import { wishlistPriceDropLabels } from "@/shared/constants/labels/wishlistPriceDrop";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import type { ProductListItem, WishlistItem } from "@/shared/api/types";

export interface WishlistPageItem {
  wishlistItem: WishlistItem;
  product: ProductListItem;
  isAvailable: boolean;
  priceNote?: string;
}

export function useWishlistPage() {
  const { data, isLoading } = useWishlist();
  const removeFromWishlist = useRemoveFromWishlist();
  const addToWishlist = useAddToWishlist();

  // Removing is reversible, so it offers Undo rather than a confirm (B-59).
  const removeItem = (productId: string) =>
    removeFromWishlist.mutate(productId, {
      onSuccess: () =>
        notifySuccess(LABELS.removedFromWishlist, {
          label: LABELS.undo,
          onClick: () => addToWishlist.mutate(productId),
        }),
    });

  const items = useMemo<WishlistPageItem[]>(() => {
    if (!data?.items?.length) return [];
    return data.items.flatMap((item) => {
      const product = item.product;
      if (!product?.id) return [];
      const variants = product.variants ?? [];
      const stockFromVariants = variants.reduce(
        (sum, variant) => sum + Number(variant.stock ?? 0),
        0,
      );
      const hydratedProduct: ProductListItem = {
        ...product,
        stock: Number(product.stock ?? stockFromVariants),
        variants,
        isWishlisted: true,
      };
      const priceNote =
        item.priceDropAmount != null
          ? `${wishlistPriceDropLabels.wishlistPriceDropped} · ${formatLabel(wishlistPriceDropLabels.wishlistPriceDropSaved, { amount: formatInr(item.priceDropAmount) })}`
          : undefined;
      return [
        {
          wishlistItem: item,
          product: hydratedProduct,
          isAvailable: item.isAvailable !== false,
          priceNote,
        },
      ];
    });
  }, [data]);

  const availableProducts = useMemo(
    () => items.filter((i) => i.isAvailable).map((i) => i.product),
    [items],
  );

  const pagination = useClientPagination(items);
  const removeError = removeFromWishlist.isError
    ? getApiErrorMessage(removeFromWishlist.error, LABELS.genericActionFailed)
    : null;

  return {
    isLoading,
    items: pagination.pageRows,
    availableProducts,
    isEmpty: !isLoading && items.length === 0,
    pagination,
    removePending: removeFromWishlist.isPending,
    removeError,
    removeItem,
  };
}
