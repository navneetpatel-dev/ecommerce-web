import type { Cart, CartItem } from "@/shared/api/types";

/** The first cart line is the one represented by a product card's counter. */
export function findProductCartItem(cart: Cart | undefined, productId: string) {
  return cart?.items.find((item) => item.product.id === productId);
}

export function groupItemsByVendor(
  items: CartItem[],
): Record<string, CartItem[]> {
  // Preserve cart list order (first-seen vendor, then items in that sequence).
  return items.reduce<Record<string, CartItem[]>>((acc, item) => {
    const vid = item.product?.vendor?.id ?? "unknown";
    if (!acc[vid]) acc[vid] = [];
    acc[vid].push(item);
    return acc;
  }, {});
}
