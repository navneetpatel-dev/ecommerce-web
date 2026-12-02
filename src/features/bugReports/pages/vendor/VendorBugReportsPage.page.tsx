"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { VENDOR_SUPPORT_ACCESS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { PATHS } from "@/shared/constants/paths/paths";
import { useMyBugReportsInfinite } from "../../api/list/bugReports.queries";
import { BugReportCardList } from "../../components/list/BugReportCardList.component";
import {
  BugReportFilters,
  useBugFiltersFromUrl,
} from "../../components/filters/BugReportFilters.component";
import { bugReportsPagesStyles } from "../customer/bugReportsPages.styles";

export function VendorBugReportsPage() {
  return (
    <RequirePermission permission={VENDOR_SUPPORT_ACCESS}>
      <Suspense
        fallback={
          <Skeleton className={bugReportsPagesStyles.skeletonFallback} />
        }
      >
        <VendorBugReportsContent />
      </Suspense>
    </RequirePermission>
  );
}

function VendorBugReportsContent() {
  const filters = useBugFiltersFromUrl();
  const query = useMyBugReportsInfinite({
    search: filters.search,
    status: filters.status,
    severity: filters.severity,
  });
  const reports = query.data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <div className={bugReportsPagesStyles.customerPageContainer}>
      <header className={bugReportsPagesStyles.customerHeaderRow}>
        <div className={bugReportsPagesStyles.customerHeaderInfo}>
          <h1 className={bugReportsPagesStyles.titleHeading}>
            {LABELS.myBugReports}
          </h1>
          <p className={bugReportsPagesStyles.customerHeaderSubtitle}>
            {LABELS.bugReportsPageDescription}
          </p>
        </div>
        <Button asChild className={bugReportsPagesStyles.customerCreateButton}>
          <Link href={PATHS.vendor.bugReportNew}>{LABELS.reportABug}</Link>
        </Button>
      </header>

      <div className={bugReportsPagesStyles.customerFiltersMargin}>
        <BugReportFilters variant="reporter" />
      </div>

      <BugReportCardList
        reports={reports}
        detailHref={PATHS.vendor.bugReport}
        createHref={PATHS.vendor.bugReportNew}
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
      />
    </div>
  );
}
