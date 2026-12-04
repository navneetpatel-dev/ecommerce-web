"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { useVendorSummary } from "../../api/overview/vendor.queries";

export function useVendorAnalyticsWorkspaceWidgets() {
  const region = useRef<HTMLDivElement>(null);
  const products = useRef<HTMLDivElement>(null);
  const showWidgets = useInView(region, { margin: "360px", once: true });
  const showProducts = useInView(products, { margin: "300px", once: true });
  const summary = useVendorSummary(undefined, { enabled: showWidgets });

  return {
    region,
    products,
    showWidgets,
    showProducts,
    summary: summary.data,
    summaryError: summary.isError,
    retrySummary: () => void summary.refetch(),
  };
}
