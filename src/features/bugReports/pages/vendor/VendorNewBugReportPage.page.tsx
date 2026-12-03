"use client";

import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import {
  PERMISSIONS,
  VENDOR_SUPPORT_ACCESS,
} from "@/shared/constants/permissions/permissions";
import { PATHS } from "@/shared/constants/paths/paths";
import { BugReportForm } from "../../components/form/BugReportForm.component";
import { bugReportsPagesStyles } from "../customer/bugReportsPages.styles";

export function VendorNewBugReportPage({
  targetVendorId,
}: { targetVendorId?: string } = {}) {
  return (
    <RequirePermission
      permission={
        targetVendorId ? PERMISSIONS.BUG_REPORT_MANAGE : VENDOR_SUPPORT_ACCESS
      }
    >
      <div className={bugReportsPagesStyles.customerNewBugContainer}>
        <BugReportForm
          targetVendorId={targetVendorId}
          successHref={
            targetVendorId ? PATHS.admin.bugReport : PATHS.vendor.bugReport
          }
        />
      </div>
    </RequirePermission>
  );
}
