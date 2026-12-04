"use client";

import { AdminAnalyticsPage } from "@/features/admin-dashboard";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { VendorAnalyticsWorkspaceWidgets } from "../../components/analytics/VendorAnalyticsWorkspaceWidgets.component";

export function VendorAnalyticsPage() {
  return (
    <RequirePermission permission={[PERMISSIONS.PAYOUT_VIEW]}>
      <AdminAnalyticsPage
        portal="vendor"
        workspaceWidgets={<VendorAnalyticsWorkspaceWidgets />}
      />
    </RequirePermission>
  );
}
