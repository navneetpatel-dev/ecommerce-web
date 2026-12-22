"use client";
import { useWorkspaceQueue } from "@/shared/hooks/lists/useWorkspaceQueue.hook";

import { Suspense } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { useAdminBugReportsInfinite } from "../../api/list/bugReports.queries";
import {
  BugReportFilters,
  useBugFiltersFromUrl,
} from "../../components/filters/BugReportFilters.component";
import { BugReportList } from "../../components/list/BugReportList.component";
import { bugReportsPagesStyles } from "../customer/bugReportsPages.styles";

export function AdminBugReportsPage() {
  return (
    <RequirePermission permission={PERMISSIONS.BUG_REPORT_MANAGE}>
      <Suspense
        fallback={
          <Skeleton className={bugReportsPagesStyles.skeletonFallback} />
        }
      >
        <AdminBugReportsContent />
      </Suspense>
    </RequirePermission>
  );
}

function AdminBugReportsContent() {
  const filters = useBugFiltersFromUrl();
  const query = useAdminBugReportsInfinite(filters);
  const {
    items: reports,
    isPhone,
    filterClassName,
    listProps,
  } = useWorkspaceQueue(query, LABELS.bugCouldNotLoad);

  const filterControls = <BugReportFilters className={filterClassName} />;

  return (
    <div className={bugReportsPagesStyles.adminPageStack}>
      {!isPhone && filterControls}
      <BugReportList
        mobileFilters={isPhone ? filterControls : undefined}
        title={
          <div className={bugReportsPagesStyles.adminTitleStack}>
            <h1 className={bugReportsPagesStyles.titleHeading}>
              {LABELS.bugReports}
            </h1>
            <p className={bugReportsPagesStyles.adminTitleDescription}>
              {LABELS.bugAdminQueueDescription}
            </p>
          </div>
        }
        reports={reports}
        detailHref={PATHS.admin.bugReport}
        exportFilename="bug-reports"
        {...listProps}
        showSeverity
        showReporter
        showModule
      />
    </div>
  );
}
