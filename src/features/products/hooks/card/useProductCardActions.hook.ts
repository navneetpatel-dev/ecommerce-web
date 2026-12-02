"use client";
import { useState } from "react";
import { useMoveToCart } from "@/features/wishlist";
import { useProductCard } from "./useProductCard.hook";
import type { ProductListItem } from "@/shared/api/types";
export function useProductCardActions(
  product: ProductListItem,
  moveFromWishlist = false,
) {
  const card = useProductCard(product);
  const move = useMoveToCart();
  const [variantDialogOpen, setVariantDialogOpen] = useState(false);
  const requiresVariantSelection = (product.variants?.length ?? 0) > 1;
  const add = async (variantId?: string) => {
    if (moveFromWishlist)
      await move.mutateAsync({ productId: product.id, variantId });
    else await card.addToCart(variantId);
    setVariantDialogOpen(false);
  };
  const handleAddToCart = () => {
    if (
      requiresVariantSelection &&
      (moveFromWishlist || card.cartQuantity === 0)
    )
      setVariantDialogOpen(true);
    else void add().catch(() => undefined);
  };
  const handleVariantConfirm = (id: string) => {
    void add(id).catch(() => undefined);
  };
  return {
    ...card,
    cartQuantity: moveFromWishlist ? 0 : card.cartQuantity,
    isAddingToCart: card.isAddingToCart || move.isPending,
    variantDialogOpen,
    setVariantDialogOpen,
    requiresVariantSelection,
    handleAddToCart,
    handleVariantConfirm,
  };
}
