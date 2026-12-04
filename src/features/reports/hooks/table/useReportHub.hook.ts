"use client";

import { useCallback, useState } from "react";
import { useWorkspaceFilterDrawer } from "@/shared/hooks/filters/useWorkspaceFilterDrawer.hook";
import type { CategoryOptionData } from "@/features/products";
import { formatWorkspaceDateRange } from "@/shared/utils/formatting/workspaceDateRange";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { defaultRange } from "./useReportHubHelpers/index";
import {
  reportsEngineApi,
  type ReportFiltersInput,
  type ReportRunResult,
} from "../../api/table/reportsEngine.api";
import { useReportCatalog } from "../filters/useReportCatalog/index";
import { useReportExport } from "../export/useReportExport.hook";
import { exportFilterDisableHint } from "../../utils/export/exportDisableHint";
import { reportFilterSummary } from "../../utils/filters/reportFilterSummary";

interface LoadedReport {
  result: ReportRunResult;
  dateLabel?: string;
}

export function useReportHub(options?: { preferAudience?: string }) {
  const {
    catalog,
    catalogError,
    onRetryCatalog,
    reportType,
    setReportTypeState,
    selected,
  } = useReportCatalog(options);

  const [initialRange] = useState(defaultRange);
  const [from, setFrom] = useState(initialRange.from);
  const [to, setTo] = useState(initialRange.to);
  const [vendorId, setVendorId] = useState("");
  const [category, setCategory] = useState<CategoryOptionData | null>(null);
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [loadedReport, setLoadedReport] = useState<LoadedReport | null>(null);
  const result = loadedReport?.result ?? null;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const drawer = useWorkspaceFilterDrawer();
  const showVendorFilter =
    !options?.preferAudience && selected?.audience !== "customer";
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

  const exportHub = useReportExport(reportType, buildFilters);

  /**
   * Pagination and clearing filters leave the panel in its current position.
   * A fresh load collapses the panel when rows came back and keeps it open on
   * empty results or errors so the user can adjust filters straight away.
   */
  const load = (
    nextPage = page,
    syncPanel = true,
    filters: ReportFiltersInput = buildFilters(),
  ) => {
    if (!reportType || dateError || loading || exportHub.controlsDisabled)
      return;
    setLoading(true);
    setError(null);
    exportHub.clearMessages();
    reportsEngineApi
      .run(reportType, {
        ...filters,
        page: nextPage,
        limit: 50,
      })
      .then((data) => {
        setLoadedReport({
          result: data,
          dateLabel: currentOnly
            ? undefined
            : formatWorkspaceDateRange(filters.from, filters.to),
        });
        setPage(nextPage);
        if (syncPanel) {
          if (data.rows.length === 0) drawer.open();
          else drawer.close();
        }
      })
      .catch((err) => {
        setError(getApiErrorMessage(err, LABELS.reportLoadError));
        if (syncPanel) drawer.open();
      })
      .finally(() => setLoading(false));
  };

  const changeReportType = (type: string) => {
    setReportTypeState(type);
    setStatus("");
    exportHub.clearMessages();
    setLoadedReport(null);
    setPage(1);
    setError(null);
  };

  const { activeCount } = reportFilterSummary({
    selectedItem: selected ?? undefined,
    from,
    to,
    vendorId: appliedVendorId,
    categoryId,
    status: appliedStatus,
  });
  const filterHint = loading
    ? LABELS.reportWaitForLoad
    : exportFilterDisableHint(exportHub);
  const loadDisabled =
    loading || !reportType || Boolean(dateError) || exportHub.controlsDisabled;
  const exportDisabled = loading || !reportType || Boolean(dateError);
  const loadHint =
    filterHint ||
    (!reportType ? LABELS.reportSelectToEnableFilters : dateError);
  const clearFilters = () => {
    setVendorId("");
    setCategory(null);
    setStatus("");
    setPage(1);
    if (reportType && !dateError) {
      load(1, false, { from: queryFrom, to: queryTo });
    } else {
      setLoadedReport(null);
      setError(null);
      exportHub.clearMessages();
    }
  };
  const loadFirstPage = () => load(1);
  const retry = () => load();

  return {
    catalog,
    catalogError,
    onRetryCatalog,
    reportType,
    setReportType: changeReportType,
    drawer,
    showVendorFilter,
    activeCount,
    clearFilters:
      loading || exportHub.controlsDisabled ? undefined : clearFilters,
    showIntro: !loading && !result && !error,
    filterHint,
    loadDisabled,
    exportDisabled,
    exportHint: loading
      ? filterHint
      : dateError || LABELS.reportExportSelectReportFirst,
    dateError,
    dateLabel: loadedReport ? loadedReport.dateLabel : dateLabel,
    loadedReportName: catalog.find((item) => item.type === result?.reportType)
      ?.label,
    loadHint,
    loadFirstPage,
    retry,
    selected,
    from,
    setFrom,
    to,
    setTo,
    vendorId,
    setVendorId,
    category,
    setCategory,
    status,
    statusFilter,
    setStatus,
    page,
    result: dateError ? null : result,
    loading,
    error: dateError ? null : error,
    exportError: exportHub.error,
    message: exportHub.message,
    exportExcel: exportHub.exportExcel,
    exportCsv: exportHub.exportCsv,
    exportPdf: exportHub.exportPdf,
    exporting: exportHub.exporting,
    exportingFormat: exportHub.exportingFormat,
    controlsDisabled: exportHub.controlsDisabled,
    setPage: (nextPage: number) => load(nextPage, false),
  };
}
