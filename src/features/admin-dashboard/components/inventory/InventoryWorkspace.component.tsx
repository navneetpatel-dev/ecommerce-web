"use client";
import type { ReactNode } from "react";
import type { PermissionKey } from "@/shared/constants/permissions/permissions";
import { InventoryFilters, type useStockList } from "@/features/inventory";
import { LABELS } from "@/shared/constants/labels";
import { AdminDataPage } from "../../pages/shared/AdminDataPage.page";
import { workspacePageStyles as styles } from "@/shared/styles/layout/workspacePage.styles";

interface Props {
  stock: ReturnType<typeof useStockList>;
  permission: PermissionKey;
  exportFilename?: string;
  children?: ReactNode;
}

export function InventoryWorkspace({
  stock,
  permission,
  exportFilename,
  children,
}: Props) {
  return (
    <div className={styles.pageStack}>
      <header className={styles.headerRow}>
        <h1 className={styles.title}>{LABELS.inventory}</h1>
      </header>
      <InventoryFilters {...stock.filters}>{children}</InventoryFilters>
      <AdminDataPage
        detailPresentation="inventory"
        title={LABELS.inventory}
        permission={permission}
        exportFilename={exportFilename}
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
