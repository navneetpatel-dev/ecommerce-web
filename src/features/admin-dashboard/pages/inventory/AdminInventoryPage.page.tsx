"use client";

import { InventoryFilters, useStockList } from "@/features/inventory";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { AdminVendorFilterSelect } from "../../components/vendors/AdminVendorFilterSelect.component";
import { AdminDataPage } from "../shared/AdminDataPage.page";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

/** Every seller's stock, with whose it is. */
export function AdminInventoryPage() {
  const stock = useStockList("admin");

  return (
    <div className={styles.pageStack}>
      <header className={styles.headerRow}>
        <h1 className={styles.title}>{LABELS.inventory}</h1>
      </header>
      <InventoryFilters {...stock.filters}>
        <AdminVendorFilterSelect
          label={LABELS.vendorColumn}
          value={stock.vendorId}
          onChange={stock.setVendorId}
        />
      </InventoryFilters>
      <AdminDataPage
        detailPresentation="inventory"
        title={LABELS.inventory}
        permission={PERMISSIONS.PRODUCT_MANAGE}
        load={stock.load}
        columnKeys={stock.columnKeys}
        columnPresentation={stock.columnPresentation}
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
