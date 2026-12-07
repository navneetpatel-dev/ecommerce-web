"use client";

import { LABELS } from "@/shared/constants/labels";
import { useReportCatalog } from "../filters/useReportCatalog/index";
import { useReportRunner } from "./useReportRunner.hook";
import { useReportHubFilters } from "./useReportHubFilters.hook";
import { useReportExport } from "../export/useReportExport.hook";
import { reportHubHints } from "../../utils/filters/reportHubHints";
import { reportFilterSummary } from "../../utils/filters/reportFilterSummary";

export function useReportHub(options?: { preferAudience?: string }) {
  const {
    catalog,
    catalogError,
    onRetryCatalog,
    reportType,
    setReportTypeState,
    selected,
  } = useReportCatalog(options);

  const filters = useReportHubFilters(selected, options?.preferAudience);
  const {
    appliedVendorId,
    categoryId,
    appliedStatus,
    currentOnly,
    dateError,
    dateLabel,
    queryFrom,
    queryTo,
    buildFilters,
  } = filters;
  const exportHub = useReportExport(reportType, buildFilters);
  const {
    page,
    setPage,
    loadedReport,
    result,
    loading,
    error,
    drawer,
    load,
    clear,
  } = useReportRunner({
    reportType,
    dateError,
    currentOnly,
    blocked: exportHub.controlsDisabled,
    buildFilters,
    onStart: exportHub.clearMessages,
  });
  const changeReportType = (type: string) => {
    setReportTypeState(type);
    filters.setStatus("");
    exportHub.clearMessages();
    clear(true);
  };

  const { activeCount } = reportFilterSummary({
    selectedItem: selected ?? undefined,
    from: filters.from,
    to: filters.to,
    vendorId: appliedVendorId,
    categoryId,
    status: appliedStatus,
  });
  const { filterHint, loadDisabled, exportDisabled, loadHint } = reportHubHints(
    {
      loading,
      reportType,
      dateError,
      controlsDisabled: exportHub.controlsDisabled,
      exportHub,
    },
  );
  const clearFilters = () => {
    filters.clearValues();
    setPage(1);
    if (reportType && !dateError) {
      load(1, false, { from: queryFrom, to: queryTo });
    } else {
      clear();
      exportHub.clearMessages();
    }
  };
  const loadFirstPage = () => load(1);
  const retry = () => load();

  return {
    ...filters,
    catalog,
    catalogError,
    onRetryCatalog,
    reportType,
    setReportType: changeReportType,
    drawer,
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
