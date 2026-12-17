import type { ProductListItem } from "@/shared/api/types";
import { toProductListItem } from "../card/productListItem";

const RECENT_KEY = "recently-viewed-products";

export function trackRecentlyViewed(
  product: Parameters<typeof toProductListItem>[0],
) {
  if (typeof window === "undefined") return;

  const productSnapshot = toProductListItem(product);

  try {
    const current = getRecentlyViewedProducts();
    const withoutCurrent = current.filter(
      (item) => item.id !== productSnapshot.id,
    );
    const next = [productSnapshot, ...withoutCurrent].slice(0, 12);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked or full. History is optional.
  }
}

export function getRecentlyViewedProducts(): ProductListItem[] {
  if (typeof window === "undefined") return [];
  try {
    const items: unknown = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
    if (!Array.isArray(items)) return [];
    return items.filter(
      (item): item is ProductListItem =>
        typeof item?.id === "string" &&
        typeof item.slug === "string" &&
        typeof item.name === "string" &&
        typeof item.basePrice === "number" &&
        typeof item.vendor?.businessName === "string",
    );
  } catch {
    return [];
  }
}
