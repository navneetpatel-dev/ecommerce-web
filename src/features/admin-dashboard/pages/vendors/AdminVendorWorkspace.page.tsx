"use client";

import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import {
  VendorAnalyticsPanel,
  VendorSummaryGrid,
  VendorSettlementReportPanel,
  VendorLowStockWidget,
  useVendorOverview,
  VendorQnaPage,
  VendorReviewsPage,
} from "@/features/vendor-dashboard";
import { SkeletonGrid } from "@/shared/components/Skeletons.component";
import { AdminVendorActivity } from "../../components/vendors/AdminVendorActivity.component";
import { adminPagesStyles as styles } from "../shared/adminPages.styles";

function VendorWorkspaceContent({ vendorId }: { vendorId: string }) {
  const overview = useVendorOverview(vendorId);

  return (
    <div className={styles.pageRoot}>
      <h1 className={styles.pageHeadingXl}>Seller workspace</h1>
      {overview.isLoading ? (
        <SkeletonGrid count={4} aspect="h-24" />
      ) : (
        <VendorSummaryGrid summary={overview.summary} />
      )}
      <VendorLowStockWidget targetVendorId={vendorId} />
      <VendorAnalyticsPanel targetVendorId={vendorId} />
      <VendorSettlementReportPanel targetVendorId={vendorId} />
      <VendorReviewsPage targetVendorId={vendorId} />
      <VendorQnaPage targetVendorId={vendorId} />
      <AdminVendorActivity vendorId={vendorId} />
    </div>
  );
}

export function AdminVendorWorkspace({ vendorId }: { vendorId: string }) {
  return (
    <RequirePermission permission={PERMISSIONS.VENDOR_MANAGE}>
      <VendorWorkspaceContent key={vendorId} vendorId={vendorId} />
    </RequirePermission>
  );
}
