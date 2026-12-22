"use client";

import { InventoryWorkspace } from "@/features/admin-dashboard";
import { useStockList } from "@/features/inventory";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";

/** The seller's own stock, option by option. */
export function VendorInventoryPage() {
  const stock = useStockList("vendor");

  return (
    <InventoryWorkspace
      stock={stock}
      permission={PERMISSIONS.PRODUCT_UPDATE}
      exportFilename="vendor-inventory"
    />
  );
}
