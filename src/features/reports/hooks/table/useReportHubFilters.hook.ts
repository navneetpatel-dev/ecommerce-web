"use client";

import { useCallback, useState } from "react";
import type { CategoryOptionData } from "@/features/products";
import { formatWorkspaceDateRange } from "@/shared/utils/formatting/workspaceDateRange";
import { LABELS } from "@/shared/constants/labels";
import { defaultRange } from "./useReportHubHelpers/index";
import type { ReportCatalogItem } from "../../api/table/reportsEngine.api";

/** The filter values of the report screen, and what they add up to (applied filters, date errors, the query). */
export function useReportHubFilters(
  selected: ReportCatalogItem | null | undefined,
  preferAudience?: string,
) {
  const [initialRange] = useState(defaultRange);
  const [from, setFrom] = useState(initialRange.from);
  const [to, setTo] = useState(initialRange.to);
  const [vendorId, setVendorId] = useState("");
  const [category, setCategory] = useState<CategoryOptionData | null>(null);
  const [status, setStatus] = useState("");
  const showVendorFilter = !preferAudience && selected?.audience !== "customer";
  const appliedVendorId = showVendorFilter ? vendorId : "";
  const categoryId = category?.id ?? "";
  const statusFilter = selected?.statusFilter;
  const appliedStatus =
    statusFilter === "action"
      ? status.trim()
      : statusFilter?.includes(status)
        ? status
        : "";
  const currentOnly = Boolean(selected?.currentOnly);
  const dateError = currentOnly
    ? ""
    : !from || !to
      ? LABELS.reportDatesRequired
      : from > to
        ? LABELS.analyticsFiltersInvalidRange
        : "";
  const dateLabel = currentOnly
    ? undefined
    : dateError
      ? LABELS.reportChooseDates
      : formatWorkspaceDateRange(from, to);
  const queryRange = currentOnly ? initialRange : { from, to };
  const queryFrom = queryRange.from;
  const queryTo = queryRange.to;

  const buildFilters = useCallback(
    () => ({
      from: queryFrom,
      to: queryTo,
      vendorId: appliedVendorId || undefined,
      categoryId: categoryId || undefined,
      status: appliedStatus || undefined,
    }),
    [appliedVendorId, categoryId, queryFrom, appliedStatus, queryTo],
  );

  const clearValues = () => {
    setVendorId("");
    setCategory(null);
    setStatus("");
  };

  return {
    from,
    setFrom,
    to,
    setTo,
    vendorId,
    setVendorId,
    category,
    setCategory,
    status,
    setStatus,
    showVendorFilter,
    appliedVendorId,
    categoryId,
    statusFilter,
    appliedStatus,
    currentOnly,
    dateError,
    dateLabel,
    queryFrom,
    queryTo,
    buildFilters,
    clearValues,
  };
}
