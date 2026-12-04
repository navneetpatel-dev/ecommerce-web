"use client";

import type { ReactNode } from "react";
import type { AnalyticsPortal } from "@/shared/api/types";
import { useAdminAnalyticsPage } from "../../hooks/analytics/useAdminAnalyticsPage.hook";
import { AdminAnalyticsLayout } from "../../components/analytics/AdminAnalyticsLayout.component";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LABELS } from "@/shared/constants/labels";
import { adminPagesStyles } from "../shared/adminPages.styles";

export function AdminAnalyticsPage({
  portal = "platform",
  workspaceWidgets,
}: { portal?: AnalyticsPortal; workspaceWidgets?: ReactNode } = {}) {
  const page = useAdminAnalyticsPage(portal);

  const fallback = page.isLoading ? (
    <AnalyticsLoading />
  ) : page.isEmpty && !page.isError && !page.filters.isInvalidDateRange ? (
    <p className={adminPagesStyles.emptyBodyText}>{LABELS.analyticsNoData}</p>
  ) : null;

  return (
    <AdminAnalyticsLayout
      data={page.data}
      portal={portal}
      workspaceWidgets={workspaceWidgets}
      fallback={fallback}
      filters={page.filters}
      isFetching={page.isFetching}
      isError={page.isError}
      error={page.error}
      onRetry={page.retry}
    />
  );
}

function AnalyticsLoading() {
  const skeletonCards = Array.from({ length: 4 }).map((_, index) => (
    <Skeleton key={index} className={adminPagesStyles.skeletonH32} />
  ));

  return (
    <div className={adminPagesStyles.stack6}>
      <div className={adminPagesStyles.gridCols4}>{skeletonCards}</div>
      <Skeleton className={adminPagesStyles.skeletonH72} />
    </div>
  );
}
