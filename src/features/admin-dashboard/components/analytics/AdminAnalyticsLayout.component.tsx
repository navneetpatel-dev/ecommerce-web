"use client";

import type { ReactNode } from "react";
import { BarChart3 } from "lucide-react";
import type { AdminAnalytics, AnalyticsPortal } from "@/shared/api/types";
import { WorkspaceFilterToolbar } from "@/shared/components/filters/WorkspaceFilterControls.component";
import { LABELS } from "@/shared/constants/labels";
import { EmptyState } from "@/shared/components/display/EmptyState.component";
import { useWorkspaceFilterDrawer } from "@/shared/hooks/filters/useWorkspaceFilterDrawer.hook";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { cn } from "@/shared/utils/dom/cn";
import { WorkspaceReportHeading } from "@/shared/components/filters/WorkspaceReportHeading.component";
import { formatWorkspaceDateRange } from "@/shared/utils/formatting/workspaceDateRange";
import { AdminAnalyticsResults } from "./AdminAnalyticsResults.component";
import { AdminAnalyticsExportBar } from "./AdminAnalyticsExportBar.component";
import { AdminAnalyticsFilterBar } from "./AdminAnalyticsFilterBar.component";
import type { useAdminAnalyticsFilters } from "../../hooks/analytics/useAdminAnalyticsFilters.hook";
import { adminAnalyticsLayoutStyles as styles } from "../../styles/analytics/adminAnalyticsLayout.styles";

interface AdminAnalyticsLayoutProps {
  data?: AdminAnalytics;
  fallback?: ReactNode;
  workspaceWidgets?: ReactNode;
  portal?: AnalyticsPortal;
  filters?: ReturnType<typeof useAdminAnalyticsFilters>;
  isFetching?: boolean;
  isError?: boolean;
  error?: unknown;
  onRetry?: () => void;
}

export function AdminAnalyticsLayout({
  data,
  fallback,
  workspaceWidgets,
  portal = "platform",
  filters,
  isFetching = false,
  isError = false,
  error,
  onRetry,
}: AdminAnalyticsLayoutProps) {
  const drawer = useWorkspaceFilterDrawer();
  const range = data?.trendRange;
  const errorMessage = data
    ? getApiErrorMessage(error, LABELS.analyticsLoadFailed)
    : LABELS.analyticsLoadFailed;

  return (
    <div className={styles.container}>
      <div>
        <div className={styles.header}>
          <WorkspaceReportHeading
            title={<h1 className={styles.headingTitle}>{LABELS.analytics}</h1>}
            icon={BarChart3}
            dateLabel={range && formatWorkspaceDateRange(range.from, range.to)}
          />
          {filters && (
            <WorkspaceFilterToolbar
              id="analytics"
              drawer={drawer}
              activeFilterCount={filters.activeFilterCount}
              onClear={filters.resetFilters}
              className={styles.filterToolbar}
            />
          )}
          <div className={styles.headerExport}>
            <AdminAnalyticsExportBar
              range={range}
              filters={filters?.queryFilters}
              disabled={
                !data || filters?.isInvalidDateRange || isFetching || isError
              }
              portal={portal}
            />
          </div>
        </div>

        {filters && (
          <AdminAnalyticsFilterBar
            portal={portal}
            drawer={drawer}
            preset={filters.preset}
            from={filters.from}
            to={filters.to}
            vendorId={filters.vendorId}
            categoryId={filters.categoryId}
            orderStatus={filters.orderStatus}
            paymentMethod={filters.paymentMethod}
            sortBy={filters.sortBy}
            isInvalidDateRange={filters.isInvalidDateRange}
            onPresetChange={filters.setPreset}
            onFromChange={filters.setFrom}
            onToChange={filters.setTo}
            onVendorChange={filters.setVendorId}
            onCategoryChange={filters.setCategoryId}
            onOrderStatusChange={filters.setOrderStatus}
            onPaymentMethodChange={filters.setPaymentMethod}
            onSortChange={filters.setSortBy}
          />
        )}
      </div>

      {isError && onRetry && (
        <EmptyState
          message={errorMessage}
          actionLabel={LABELS.retry}
          onAction={onRetry}
        />
      )}

      {data ? (
        <div
          aria-busy={isFetching}
          className={cn(styles.results, isFetching && styles.resultsUpdating)}
        >
          <AdminAnalyticsResults
            data={data}
            portal={portal}
            vendorScoped={portal === "vendor" || Boolean(filters?.vendorId)}
          />
        </div>
      ) : (
        fallback
      )}

      {data && workspaceWidgets}
    </div>
  );
}
