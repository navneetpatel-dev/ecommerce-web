"use client";

import { AdminDataPage } from "@/features/admin-dashboard";
import { InventoryFilters, useStockList } from "@/features/inventory";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { vendorPagesStyles } from "../overview/vendorPages.styles";

/** The seller's own stock, option by option. */
export function VendorInventoryPage() {
  const stock = useStockList("vendor");

  return (
    <div className={vendorPagesStyles.stackMd}>
      <InventoryFilters {...stock.filters} />
      <AdminDataPage
        title={LABELS.inventory}
        permission={PERMISSIONS.PRODUCT_UPDATE}
        load={stock.load}
        columnKeys={stock.columnKeys}
        cellOverrides={stock.cellOverrides}
        actions={stock.actions}
        fetchRowDetail={fetchRowDetail}
      />
    </div>
  );
}

/** The row already holds everything about the option. */
async function fetchRowDetail(row: Record<string, unknown>) {
  return { ...row };
}
