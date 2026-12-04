"use client";

import { useMemo } from "react";
import type { AdminAnalytics } from "@/shared/api/types";

export function useAdminAnalyticsLayout(data: AdminAnalytics) {
  const topVendorItems = useMemo(
    () =>
      data.topVendors.map((v) => ({
        id: v.id,
        label: v.businessName,
        revenue: v.revenue,
        sharePercent: v.sharePercent,
      })),
    [data.topVendors],
  );

  const topCategoryItems = useMemo(
    () =>
      data.topCategories.map((c) => ({
        id: c.id,
        label: c.name,
        revenue: c.revenue,
        sharePercent: c.sharePercent,
      })),
    [data.topCategories],
  );

  const revenue = useMemo(
    () => ({
      gmv: data.gmv,
      paidGmv: data.paidGmv,
      aov: data.aov,
      growthPct: data.revenueGrowthPct,
    }),
    [data.gmv, data.paidGmv, data.aov, data.revenueGrowthPct],
  );

  return {
    exportRange: data.trendRange,
    topVendorItems,
    topCategoryItems,
    revenue,
  };
}
