"use client";

import { useRef } from "react";
import {
  useAddToCart,
  useRemoveCartItem,
  useUpdateCartItem,
} from "@/features/cart";
import type { Cart } from "@/shared/api/types";
import type { ProductCartControl } from "../../../types/detail/types";

interface UseProductDetailActionsOptions {
  cart?: Cart;
  canAddToCart: boolean;
  resolvedVariantId: string | null;
  needsOptionSelection: boolean;
  variantUnavailable: boolean;
  maxQuantity: number;
}

export function useProductDetailActions({
  cart,
  canAddToCart,
  resolvedVariantId,
  needsOptionSelection,
  variantUnavailable,
  maxQuantity,
}: UseProductDetailActionsOptions) {
  const add = useAddToCart();
  const update = useUpdateCartItem();
  const remove = useRemoveCartItem();
  const pending = useRef(false);
  const variantId =
    needsOptionSelection || variantUnavailable ? null : resolvedVariantId;
  const item = variantId
    ? cart?.items.find((line) => line.variantId === variantId)
    : undefined;
  const limit = Math.min(maxQuantity, item?.maxQuantity ?? maxQuantity);

  // Both purchase controls share this guard, including clicks before React
  // renders the mutation's pending state.
  const runMutation = (mutate: () => Promise<unknown>) => {
    if (pending.current) return;
    pending.current = true;
    void mutate()
      .catch(() => undefined)
      .finally(() => {
        pending.current = false;
      });
  };

  const handleAddToCart = () => {
    if (!canAddToCart || !variantId || item || limit < 1) return;
    runMutation(() =>
      add.mutateAsync({
        variantId,
        quantity: 1,
        openDrawer: false,
      }),
    );
  };

  const cartControl: ProductCartControl | undefined = item && {
    quantity: item.quantity,
    max: !canAddToCart || item.isAvailable === false ? item.quantity : limit,
    disabled:
      item.id.startsWith("optimistic-") ||
      add.isPending ||
      update.isPending ||
      remove.isPending,
    onChange: (next) => {
      if (item.id.startsWith("optimistic-")) return;
      if (next < 1) {
        runMutation(() => remove.mutateAsync(item.id));
      } else if (
        next < item.quantity ||
        (next > item.quantity &&
          canAddToCart &&
          item.isAvailable !== false &&
          next <= limit)
      ) {
        runMutation(() =>
          update.mutateAsync({ itemId: item.id, quantity: next }),
        );
      }
    },
  };

  return {
    cartControl,
    isAddingToCart: add.isPending || remove.isPending,
    handleAddToCart,
  };
}
