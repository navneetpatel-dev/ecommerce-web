"use client";

import { useMediaQuery } from "@/shared/hooks/responsive/use-media-query.hook";
import { responsiveTableFiltersStyles } from "@/shared/styles/filters/responsiveTableFilters.styles";
import { Suspense } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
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
  const isPhone = useMediaQuery("(width < 40rem)");
  const filters = useBugFiltersFromUrl();
  const query = useAdminBugReportsInfinite(filters);
  const reports = query.data?.pages.flatMap((p) => p.items) ?? [];

  const filterControls = (
    <BugReportFilters
      className={
        isPhone ? responsiveTableFiltersStyles.compactWrapper : undefined
      }
    />
  );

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
        isLoading={query.isLoading}
        isError={query.isError}
        errorMessage={
          query.error
            ? getApiErrorMessage(query.error, LABELS.bugCouldNotLoad)
            : undefined
        }
        hasNextPage={query.hasNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
        onLoadMore={query.fetchNextPage}
        onRefresh={query.refetch}
        showSeverity
        showReporter
        showModule
      />
    </div>
  );
}
