"use client";

import { useVendorOrderManagement } from "../../hooks/orders/useVendorOrderManagement.hook";
import { SkeletonRows } from "@/shared/components/Skeletons.component";
import { EmptyState } from "@/shared/components/display/EmptyState.component";
import { PaginationContainer } from "@/shared/containers/navigation/PaginationContainer.container";
import {
  VendorOrdersTable,
  type VendorSubOrder,
} from "../../components/orders/VendorOrdersTable.component";
import { VendorOrdersFilters } from "../../components/orders/VendorOrdersFilters.component";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { tablePageHeaderStyles } from "@/shared/styles/table.styles";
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
      <div className={tablePageHeaderStyles.aboveCardList}>
        <h1 className={vendorPagesStyles.pageHeading}>
          {LABELS.orderManagement}
        </h1>
        <VendorOrdersFilters {...orders.filters} />
      </div>
      {orders.statusError ? (
        <p role="alert" className={vendorPagesStyles.errorAlert}>
          {orders.statusError}
        </p>
      ) : null}
      {orders.isLoading ? (
        <SkeletonRows count={5} />
      ) : !orders.data?.items?.length ? (
        <EmptyState
          message={
            orders.hasActiveFilters
              ? "No orders found matching your search and filter criteria."
              : LABELS.noOrdersFound
          }
        />
      ) : (
        <>
          <VendorOrdersTable
            targetVendorId={targetVendorId}
            orders={orders.data.items as unknown as VendorSubOrder[]}
            updatingId={orders.updatingId}
            statusError={orders.statusError}
            statusErrorId={orders.statusErrorId}
            onSetUpdatingId={orders.setUpdatingId}
            onStatusChange={orders.handleStatusChange}
          />
          {orders.totalPages > 1 ? (
            <PaginationContainer
              currentPage={orders.page}
              totalPages={orders.totalPages}
              onPageChange={orders.setPage}
            />
          ) : null}
        </>
      )}
    </RequirePermission>
  );
}
