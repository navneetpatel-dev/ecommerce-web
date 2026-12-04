"use client";

import dynamic from "next/dynamic";
import { EmptyState } from "@/shared/components/display/EmptyState.component";
import { LABELS } from "@/shared/constants/labels";
import { SkeletonGrid } from "@/shared/components/Skeletons.component";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { VendorSummaryGrid } from "../overview/VendorSummaryGrid.component";
import { VendorLowStockWidget } from "../products/VendorLowStockWidget.component";
import { useVendorAnalyticsWorkspaceWidgets } from "../../hooks/analytics/useVendorAnalyticsWorkspaceWidgets.hook";
import { vendorAnalyticsWorkspaceStyles as styles } from "../../styles/analytics/vendorAnalyticsWorkspace.styles";

const ProductsTable = dynamic(
  () =>
    import("../../pages/products/ProductsTable.page").then(
      (module) => module.ProductsTable,
    ),
  { loading: () => <SkeletonGrid count={1} aspect="h-32" /> },
);

const productPermissions = [
  PERMISSIONS.PRODUCT_CREATE,
  PERMISSIONS.PRODUCT_UPDATE,
  PERMISSIONS.PRODUCT_DELETE,
];

export function VendorAnalyticsWorkspaceWidgets() {
  const {
    region,
    products,
    showWidgets,
    showProducts,
    summary,
    summaryError,
    retrySummary,
  } = useVendorAnalyticsWorkspaceWidgets();

  return (
    <div ref={region} className={styles.root}>
      {showWidgets ? (
        <>
          {summary ? (
            <VendorSummaryGrid summary={summary} />
          ) : summaryError ? (
            <EmptyState
              message={LABELS.errorRetryHint}
              actionLabel={LABELS.retry}
              onAction={retrySummary}
            />
          ) : (
            <SkeletonGrid count={4} aspect="h-24" />
          )}
          <RequirePermission permission={productPermissions}>
            <VendorLowStockWidget />
            <div ref={products}>{showProducts && <ProductsTable />}</div>
          </RequirePermission>
        </>
      ) : (
        <SkeletonGrid count={4} aspect="h-24" />
      )}
    </div>
  );
}
