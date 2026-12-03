"use client";

import { useVendorSummary } from "../../api/overview/vendor.queries";

export function useVendorOverview(targetVendorId?: string) {
  const { data: summary, isLoading } = useVendorSummary(targetVendorId);
  return { summary, isLoading };
}
