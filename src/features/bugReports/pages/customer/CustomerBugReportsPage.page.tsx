"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { ButtonGroup } from "@/shared/components/ui/button-group";
import { CustomerListExport } from "@/shared/components/DataTable/CustomerListExport.component";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { workspacePageStyles } from "@/shared/styles/layout/workspacePage.styles";
import { PATHS } from "@/shared/constants/paths/paths";
import { SupportAuthGate } from "@/features/supportTickets";
import { useMyBugReportsInfinite } from "../../api/list/bugReports.queries";
import { bugReportsApi } from "../../api/list/bugReports.api";
import { customerBugExportColumns } from "../../utils/list/customerBugExport";
import { BugReportCardList } from "../../components/list/BugReportCardList.component";
import {
  BugReportFilters,
  useBugFiltersFromUrl,
} from "../../components/filters/BugReportFilters.component";
import { bugReportsPagesStyles } from "./bugReportsPages.styles";

export function CustomerBugReportsPage() {
  return (
    <SupportAuthGate
      message={LABELS.bugSignInRequired}
      loginNext={PATHS.bugReports}
    >
      <Suspense
        fallback={
          <Skeleton className={bugReportsPagesStyles.skeletonFallback} />
        }
      >
        <CustomerBugReportsContent />
      </Suspense>
    </SupportAuthGate>
  );
}

function CustomerBugReportsContent() {
  const filters = useBugFiltersFromUrl();
  const listFilters = {
    search: filters.search,
    status: filters.status,
    severity: filters.severity,
  };
  const query = useMyBugReportsInfinite(listFilters);
  const reports = query.data?.pages.flatMap((p) => p.items) ?? [];
  const fetchExportPage = (cursor: string | null) =>
    bugReportsApi.listMine({ ...listFilters, cursor });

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
        <ButtonGroup className={workspacePageStyles.headerActionsPair}>
          <CustomerListExport
            columns={customerBugExportColumns}
            filename="my-bug-reports"
            fetchPage={fetchExportPage}
            rows={reports}
            disabled={query.isLoading || query.isError}
          />
          <Button
            asChild
            className={bugReportsPagesStyles.customerCreateButton}
          >
            <Link href={PATHS.bugReportNew}>{LABELS.reportABug}</Link>
          </Button>
        </ButtonGroup>
      </header>

      <div className={bugReportsPagesStyles.customerFiltersMargin}>
        <BugReportFilters variant="reporter" />
      </div>

      <BugReportCardList
        reports={reports}
        detailHref={PATHS.bugReport}
        createHref={PATHS.bugReportNew}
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
