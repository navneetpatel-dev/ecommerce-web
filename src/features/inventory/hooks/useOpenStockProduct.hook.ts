"use client";

import { useRouter } from "next/navigation";
import { PATHS } from "@/shared/constants/paths/paths";
import { navigate } from "@/shared/utils/navigation/navigate";
import type { StockRow } from "@/shared/api/inventory.api";
import type { StockViewer } from "../constants/stockViews";

/** Opens the product: the vendor's own editor, or the platform's list searched for it. */
export function useOpenStockProduct(row: StockRow, viewer: StockViewer) {
  const router = useRouter();
  const path =
    viewer === "vendor"
      ? PATHS.vendor.productEditQuery(row.productId)
      : `${PATHS.admin.products}?search=${encodeURIComponent(row.productName)}`;
  return () => navigate(router, path);
}
