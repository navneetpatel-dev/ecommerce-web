"use client";

import { useQueryClient } from "@tanstack/react-query";
import { cartKeys, patchRemoveCartItem } from "@/features/cart";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import type { Cart, ProductListItem } from "@/shared/api/types";

/** Keep quick add responsive while the shared cart waits for the real line ID. */
export function useOptimisticCartPatch(product: ProductListItem) {
  const queryClient = useQueryClient();
  const accessToken = useAuthStore((state) => state.accessToken);
  const queryKey = cartKeys.forAuth(accessToken);

  return (variantId: string, quantity: number) => {
    const id = `optimistic-${variantId}`;
    void queryClient.cancelQueries({ queryKey, exact: true });
    queryClient.setQueryData<Cart>(queryKey, (cart) => {
      const current = cart ?? { id: "optimistic-cart", items: [] };
      if (current.items.some((item) => item.variantId === variantId))
        return current;

      return {
        ...current,
        items: [
          ...current.items,
          {
            id,
            variantId,
            quantity,
            isAvailable: true,
            unavailableReason: null,
            product: {
              id: product.id,
              name: product.name,
              slug: product.slug,
              imageUrl: product.imageUrl,
              price: product.basePrice,
              displayPrice: product.displayPrice,
              vendor: product.vendor,
            },
            variant: { sku: "", attributes: {} },
          },
        ],
        merchandiseSubtotal: undefined,
        total: undefined,
        pricingPreview: undefined,
      };
    });

    return () => {
      queryClient.setQueryData<Cart>(queryKey, (cart) =>
        cart?.items.some((item) => item.id === id)
          ? patchRemoveCartItem(cart, id)
          : cart,
      );
      void queryClient.invalidateQueries({ queryKey, exact: true });
    };
  };
}
