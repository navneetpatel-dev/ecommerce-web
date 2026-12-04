"use client";

import { useMemo } from "react";
import type { AdminAnalytics } from "@/shared/api/types";

export function useAdminAnalyticsLayout(data?: AdminAnalytics) {
  const topVendorItems = useMemo(
    () =>
      (data?.topVendors ?? []).map((v) => ({
        id: v.id,
        label: v.businessName,
        revenue: v.revenue,
        sharePercent: v.sharePercent,
      })),
    [data?.topVendors],
  );

  const topCategoryItems = useMemo(
    () =>
      (data?.topCategories ?? []).map((c) => ({
        id: c.id,
        label: c.name,
        revenue: c.revenue,
        sharePercent: c.sharePercent,
      })),
    [data?.topCategories],
  );

  const revenue = useMemo(
    () => ({
      gmv: data?.gmv ?? 0,
      paidGmv: data?.paidGmv ?? 0,
      aov: data?.aov ?? 0,
      growthPct: data?.revenueGrowthPct ?? null,
    }),
    [data?.gmv, data?.paidGmv, data?.aov, data?.revenueGrowthPct],
  );

  return {
    exportRange: data?.trendRange,
    topVendorItems,
    topCategoryItems,
    revenue,
  };
}
