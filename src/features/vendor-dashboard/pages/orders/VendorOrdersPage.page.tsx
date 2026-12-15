"use client";

import { useVendorOrderManagement } from "../../hooks/orders/useVendorOrderManagement.hook";
import { VendorOrdersTable } from "../../components/orders/VendorOrdersTable.component";
import { VendorOrdersFilters } from "../../components/orders/VendorOrdersFilters.component";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";
import { vendorPagesStyles } from "../overview/vendorPages.styles";

export function VendorOrdersPage({
  targetVendorId,
}: { targetVendorId?: string } = {}) {
  const orders = useVendorOrderManagement(targetVendorId);

  return (
    <RequirePermission
      permission={
        targetVendorId ? PERMISSIONS.ORDER_MANAGE : PERMISSIONS.SUBORDER_MANAGE
      }
    >
      <div className={workspacePageStyles.pageStack}>
        <header className={workspacePageStyles.headerRow}>
          <h1 className={workspacePageStyles.title}>{LABELS.orders}</h1>
        </header>
        <VendorOrdersFilters {...orders.filters} />
        {orders.statusError ? (
          <p role="alert" className={vendorPagesStyles.errorAlert}>
            {orders.statusError}
          </p>
        ) : null}
        <VendorOrdersTable
          targetVendorId={targetVendorId}
          orders={orders.data?.items}
          updatingId={orders.updatingId}
          statusError={orders.statusError}
          statusErrorId={orders.statusErrorId}
          onSetUpdatingId={orders.setUpdatingId}
          onStatusChange={orders.handleStatusChange}
          loading={orders.isLoading}
          refreshing={orders.refreshing}
          error={orders.loadError}
          onRefresh={orders.refetch}
          pagination={orders.pagination}
          emptyMessage={
            orders.hasActiveFilters
              ? "No orders found matching your search and filter criteria."
              : LABELS.noOrdersFound
          }
        />
      </div>
    </RequirePermission>
  );
}
