"use client";

import { useVendorReturnManagement } from "../../hooks/returns/useVendorReturnManagement.hook";
import { VendorReturnsTable } from "../../components/returns/VendorReturnsTable.component";
import { AdminReturnsFilters } from "@/features/admin-dashboard";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";

export function VendorReturnsPage() {
  const returns = useVendorReturnManagement();

  return (
    <RequirePermission permission={PERMISSIONS.SUBORDER_MANAGE}>
      <div className={workspacePageStyles.pageStack}>
        <header className={workspacePageStyles.headerRow}>
          <h1 className={workspacePageStyles.title}>{LABELS.returnsRefunds}</h1>
        </header>
        <AdminReturnsFilters {...returns.filters} />
        <VendorReturnsTable
          returns={returns.data?.items}
          loading={returns.isLoading}
          refreshing={returns.refreshing}
          error={returns.loadError}
          onRefresh={returns.refetch}
          pagination={returns.pagination}
          emptyMessage={
            returns.hasActiveFilters
              ? "No returns found matching your search and filter criteria."
              : LABELS.noReturnsYet
          }
        />
      </div>
    </RequirePermission>
  );
}
