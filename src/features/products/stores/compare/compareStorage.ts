import type { ProductListItem } from "@/shared/api/types";
import { STORAGE_KEYS } from "@/shared/constants/storage/storage";

/**
 * Session-scoped compare tray persistence. Storage is never trusted: a parse
 * failure, a cleared store, or a private-mode quota error all degrade to an
 * empty tray instead of breaking the PLP.
 */
export function readStoredCompare(): ProductListItem[] {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEYS.COMPARE_SELECTION);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed
          .flatMap((item: unknown) => {
            const id =
              typeof item === "string"
                ? item
                : item && typeof item === "object" && "id" in item
                  ? item.id
                  : null;
            return typeof id === "string" && /^[0-9a-f-]{36}$/i.test(id)
              ? [{ id } as ProductListItem]
              : [];
          })
          .slice(0, 4)
      : [];
  } catch {
    return [];
  }
}

export function writeStoredCompare(products: ProductListItem[]): void {
  try {
    if (products.length === 0) {
      window.sessionStorage.removeItem(STORAGE_KEYS.COMPARE_SELECTION);
      return;
    }
    window.sessionStorage.setItem(
      STORAGE_KEYS.COMPARE_SELECTION,
      JSON.stringify(products.map((product) => product.id)),
    );
  } catch {
    /* Storage unavailable (private mode / quota) — the tray stays in memory. */
  }
}
