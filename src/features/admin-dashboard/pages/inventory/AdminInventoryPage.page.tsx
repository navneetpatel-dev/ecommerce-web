"use client";

import { InventoryFilters, useStockList } from "@/features/inventory";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { AdminDataPage } from "../shared/AdminDataPage.page";
import { adminPagesStyles } from "../shared/adminPages.styles";

/** Every seller's stock, with whose it is. */
export function AdminInventoryPage() {
  const stock = useStockList("admin");

  return (
    <div className={adminPagesStyles.stack6}>
      <InventoryFilters {...stock.filters} />
      <AdminDataPage
        title={LABELS.inventory}
        permission={PERMISSIONS.PRODUCT_MANAGE}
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
