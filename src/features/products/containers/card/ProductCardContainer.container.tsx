"use client";

import { useProductCardActions } from "../../hooks/card/useProductCardActions.hook";
import { ProductCard } from "../../components/card/ProductCard.component";
import { ProductVariantDialog } from "../../components/variants/ProductVariantDialog.component";
import type { ProductListItem } from "@/shared/api/types";

interface ProductCardContainerProps {
  product: ProductListItem;
  priceNote?: string;
  quickAddLabel?: string;
  moveFromWishlist?: boolean;
  showWishlist?: boolean;
  showQuickAdd?: boolean;
  compareMode?: boolean;
  isCompared?: boolean;
  compareAtLimit?: boolean;
  onToggleCompare?: (product: ProductListItem) => void;
}

export function ProductCardContainer({
  product,
  priceNote,
  moveFromWishlist,
  quickAddLabel,
  showWishlist,
  showQuickAdd,
  compareMode,
  isCompared,
  compareAtLimit,
  onToggleCompare,
}: ProductCardContainerProps) {
  const card = useProductCardActions(product, moveFromWishlist);
  const {
    variantDialogOpen,
    setVariantDialogOpen,
    requiresVariantSelection,
    handleAddToCart,
    handleVariantConfirm,
  } = card;

  return (
    <>
      <ProductCard
        product={product}
        priceNote={priceNote}
        quickAddLabel={quickAddLabel}
        showWishlist={showWishlist}
        showQuickAdd={showQuickAdd}
        compareMode={compareMode}
        isCompared={isCompared}
        compareAtLimit={compareAtLimit}
        isWishlisted={card.isWishlisted}
        isAddingToCart={card.isAddingToCart}
        cartQuantity={card.cartQuantity}
        maxQuantity={card.maxQuantity}
        showMrp={card.showMrp}
        discountPercent={card.discountPercent}
        onPrefetch={card.prefetch}
        onToggleWishlist={card.toggleWishlist}
        onAddToCart={handleAddToCart}
        onQuantityChange={card.setQuantity}
        onToggleCompare={onToggleCompare}
      />

      {requiresVariantSelection ? (
        <ProductVariantDialog
          open={variantDialogOpen}
          productName={product.name}
          productSlug={product.slug || product.id}
          isAddingToCart={card.isAddingToCart}
          onOpenChange={setVariantDialogOpen}
          onConfirm={handleVariantConfirm}
        />
      ) : null}
    </>
  );
}
