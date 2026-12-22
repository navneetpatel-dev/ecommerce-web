"use client";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { BugReportDetailContent } from "../shared/BugReportDetailContent.component";
export function AdminBugReportDetailPage() {
  return (
    <RequirePermission permission={PERMISSIONS.BUG_REPORT_MANAGE}>
      <BugReportDetailContent mode="admin" />
    </RequirePermission>
  );
}
