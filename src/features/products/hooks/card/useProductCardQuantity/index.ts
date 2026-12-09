"use client";

import {
  useAddToCart,
  useRemoveCartItem,
  useUpdateCartItem,
} from "@/features/cart";
import type { CartItem, ProductListItem } from "@/shared/api/types";
import {
  cartLineQuantityMax,
  clampCartQuantity,
} from "@/shared/constants/cart/cart";
import { resolveProductStock } from "../../../utils/card/productListItem";
import { useOptimisticCartPatch } from "../useOptimisticCartPatch/index";

interface UseProductCardQuantityOptions {
  product: ProductListItem;
  variantId?: string;
  cartItem: CartItem | null;
}

export function useProductCardQuantity({
  product,
  variantId,
  cartItem,
}: UseProductCardQuantityOptions) {
  const add = useAddToCart();
  const update = useUpdateCartItem();
  const remove = useRemoveCartItem();
  const addOptimisticLine = useOptimisticCartPatch(product);
  const cartQuantity = cartItem?.quantity ?? 0;
  const variantStock = product.variants?.find(
    (variant) => variant.id === variantId,
  )?.stock;
  const maxQuantity =
    cartItem?.isAvailable === false
      ? cartQuantity
      : (cartItem?.maxQuantity ??
        cartLineQuantityMax(variantStock ?? resolveProductStock(product)));
  const isMutating =
    add.isPending ||
    update.isPending ||
    remove.isPending ||
    Boolean(cartItem?.id.startsWith("optimistic-"));

  const setQuantity = (next: number, requestedVariantId = variantId) => {
    if (!requestedVariantId || isMutating) return;

    const matchingItem =
      cartItem?.variantId === requestedVariantId ? cartItem : null;
    if (matchingItem) {
      if (next <= 0) {
        remove.mutate(matchingItem.id);
      } else if (
        next < matchingItem.quantity ||
        (matchingItem.isAvailable !== false &&
          next > matchingItem.quantity &&
          next <= maxQuantity)
      ) {
        update.mutate({
          itemId: matchingItem.id,
          quantity: clampCartQuantity(next),
        });
      }
      return;
    }

    if (next <= 0) return;
    const requestedStock = product.variants?.find(
      (variant) => variant.id === requestedVariantId,
    )?.stock;
    const limit = cartLineQuantityMax(
      requestedStock ?? resolveProductStock(product),
    );
    const quantity = Math.min(limit, clampCartQuantity(next));
    if (quantity < 1) return;

    const rollback = addOptimisticLine(requestedVariantId, quantity);
    void add
      .mutateAsync({
        variantId: requestedVariantId,
        quantity,
        openDrawer: false,
      })
      .catch(rollback);
  };

  return { cartQuantity, maxQuantity, setQuantity, isMutating };
}
