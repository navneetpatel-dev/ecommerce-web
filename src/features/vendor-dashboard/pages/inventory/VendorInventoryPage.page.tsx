"use client";

import { AdminDataPage } from "@/features/admin-dashboard";
import { InventoryFilters, useStockList } from "@/features/inventory";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { adminHeaderLayoutStyles as styles } from "../../../admin-dashboard/styles/shared/adminHeaderLayout.styles";

/** The seller's own stock, option by option. */
export function VendorInventoryPage() {
  const stock = useStockList("vendor");

  return (
    <div className={styles.pageStack}>
      <header className={styles.headerRow}>
        <h1 className={styles.title}>{LABELS.inventory}</h1>
      </header>
      <InventoryFilters {...stock.filters} />
      <AdminDataPage
        detailPresentation="inventory"
        title={LABELS.inventory}
        permission={PERMISSIONS.PRODUCT_UPDATE}
        load={stock.load}
        columnKeys={stock.columnKeys}
        columnPresentation={stock.columnPresentation}
        exportFilename="vendor-inventory"
        cellOverrides={stock.cellOverrides}
        actions={stock.actions}
        hideTitle
        fetchRowDetail={fetchRowDetail}
      />
    </div>
  );
}

/** The row already holds everything about the option. */
async function fetchRowDetail(row: Record<string, unknown>) {
  return { ...row };
}
