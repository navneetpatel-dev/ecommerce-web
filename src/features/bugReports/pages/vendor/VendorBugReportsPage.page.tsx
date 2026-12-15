"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { VENDOR_SUPPORT_ACCESS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { PATHS } from "@/shared/constants/paths/paths";
import { useMediaQuery } from "@/shared/hooks/responsive/use-media-query.hook";
import { responsiveTableFiltersStyles } from "@/shared/styles/filters/responsiveTableFilters.styles";
import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";
import { useMyBugReportsInfinite } from "../../api/list/bugReports.queries";
import { BugReportList } from "../../components/list/BugReportList.component";
import {
  BugReportFilters,
  useBugFiltersFromUrl,
} from "../../components/filters/BugReportFilters.component";
import { bugReportsPagesStyles as styles } from "../customer/bugReportsPages.styles";

export function VendorBugReportsPage() {
  return (
    <RequirePermission permission={VENDOR_SUPPORT_ACCESS}>
      <Suspense fallback={<Skeleton className={styles.skeletonFallback} />}>
        <VendorBugReportsContent />
      </Suspense>
    </RequirePermission>
  );
}

function VendorBugReportsContent() {
  const filters = useBugFiltersFromUrl();
  const isPhone = useMediaQuery("(width < 40rem)");
  const query = useMyBugReportsInfinite({
    search: filters.search,
    status: filters.status,
    severity: filters.severity,
  });
  const reports = query.data?.pages.flatMap((page) => page.items) ?? [];
  const filterControls = (
    <BugReportFilters
      variant="reporter"
      className={
        isPhone ? responsiveTableFiltersStyles.compactWrapper : undefined
      }
    />
  );
  const errorMessage = query.error
    ? getApiErrorMessage(query.error, LABELS.bugCouldNotLoad)
    : undefined;

  return (
    <div className={styles.adminPageStack}>
      {!isPhone && filterControls}
      <BugReportList
        title={
          <header className={workspacePageStyles.headerRow}>
            <div className={styles.adminTitleStack}>
              <h1 className={styles.titleHeading}>{LABELS.bugReports}</h1>
              <p className={styles.adminTitleDescription}>
                {LABELS.bugReportsPageDescription}
              </p>
            </div>
            <Button asChild size="sm" className={styles.vendorCreateButton}>
              <Link href={PATHS.vendor.bugReportNew}>
                <Plus aria-hidden />
                {LABELS.reportABug}
              </Link>
            </Button>
          </header>
        }
        mobileFilters={isPhone ? filterControls : undefined}
        reports={reports}
        detailHref={PATHS.vendor.bugReport}
        exportFilename="vendor-bug-reports"
        isLoading={query.isLoading}
        isError={query.isError}
        errorMessage={errorMessage}
        hasNextPage={query.hasNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
        onLoadMore={query.fetchNextPage}
        onRefresh={query.refetch}
        showModule
        showSeverity
      />
    </div>
  );
}
