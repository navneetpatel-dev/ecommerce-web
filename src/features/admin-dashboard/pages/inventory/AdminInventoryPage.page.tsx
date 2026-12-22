"use client";

import { LABELS } from "@/shared/constants/labels";
import { InventoryWorkspace } from "../../components/inventory/InventoryWorkspace.component";
import { useStockList } from "@/features/inventory";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { AdminVendorFilterSelect } from "../../components/vendors/AdminVendorFilterSelect.component";

/** Every seller's stock, with whose it is. */
export function AdminInventoryPage() {
  const stock = useStockList("admin");

  return (
    <InventoryWorkspace stock={stock} permission={PERMISSIONS.PRODUCT_MANAGE}>
      <AdminVendorFilterSelect
        label={LABELS.vendorColumn}
        value={stock.vendorId}
        onChange={stock.setVendorId}
      />
    </InventoryWorkspace>
  );
}
