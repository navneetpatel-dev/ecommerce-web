"use client";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { VENDOR_SUPPORT_ACCESS } from "@/shared/constants/permissions/permissions";
import { BugReportDetailContent } from "../shared/BugReportDetailContent.component";
export function VendorBugReportDetailPage() {
  return (
    <RequirePermission permission={VENDOR_SUPPORT_ACCESS}>
      <BugReportDetailContent mode="reporter" />
    </RequirePermission>
  );
}
