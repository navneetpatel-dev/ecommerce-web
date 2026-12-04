"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  DEFAULT_ANALYTICS_RANGE,
  readAnalyticsDateRange,
  type AnalyticsQuickRange,
} from "@/shared/utils/analytics/analyticsDateRange";

export function useAnalyticsFilterParams() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const presetValue = params.get("preset");
  const fromValue = params.get("from");
  const toValue = params.get("to");
  const range = useMemo(
    () => readAnalyticsDateRange(presetValue, fromValue, toValue),
    [presetValue, fromValue, toValue],
  );

  const updateParams = useCallback(
    (patch: Record<string, string | undefined>) => {
      const next = new URLSearchParams(params.toString());
      for (const [key, value] of Object.entries(patch)) {
        if (value) next.set(key, value);
        else next.delete(key);
      }
      const query = next.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [params, pathname, router],
  );

  const setPreset = (next: AnalyticsQuickRange) => {
    if (next === range.preset) return;
    updateParams({
      preset: next === DEFAULT_ANALYTICS_RANGE ? undefined : next,
      from: undefined,
      to: undefined,
    });
  };

  return {
    params,
    updateParams,
    ...range,
    isInvalidDateRange: range.from > range.to,
    hasDateFilter: range.preset !== DEFAULT_ANALYTICS_RANGE,
    setPreset,
    setFrom: (from: string) =>
      updateParams({ preset: "custom", from, to: range.to }),
    setTo: (to: string) =>
      updateParams({ preset: "custom", from: range.from, to }),
    resetFilters: () => router.replace(pathname, { scroll: false }),
  };
}
