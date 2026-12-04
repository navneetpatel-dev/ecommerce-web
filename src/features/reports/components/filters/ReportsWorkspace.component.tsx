"use client";

import { FileChartColumn } from "lucide-react";
import { EmptyState } from "@/shared/components/display/EmptyState.component";
import { WorkspaceReportHeading } from "@/shared/components/filters/WorkspaceReportHeading.component";
import { WorkspaceFilterToolbar } from "@/shared/components/filters/WorkspaceFilterControls.component";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { ReportExportMenu } from "../export/ReportExportMenu.component";
import { ReportExportStatus } from "../export/ReportExportStatus.component";
import { ReportTable } from "../table/ReportTable.component";
import { useReportHub } from "../../hooks/table/useReportHub.hook";
import { reportsPageStyles as styles } from "../../styles/filters/reportsWorkspace.styles";
import { ReportFilterBar } from "./ReportFilterBar.component";
import { ReportTypeSelect } from "./ReportTypeSelect.component";

export function ReportsWorkspace({
  preferAudience,
}: {
  preferAudience?: "vendor";
}) {
  const hub = useReportHub({ preferAudience });

  const heading = (
    <WorkspaceReportHeading
      title={<h1 className={styles.headingTitle}>{LABELS.reports}</h1>}
      icon={FileChartColumn}
      dateLabel={hub.dateLabel}
      reportName={hub.loadedReportName}
    />
  );

  if (hub.catalogError) {
    return (
      <div className={styles.pageContent}>
        <header className={styles.header}>{heading}</header>
        <div role="alert" className={styles.errorContainer}>
          <p className={styles.errorText}>{hub.catalogError}</p>
          <button
            type="button"
            onClick={hub.onRetryCatalog}
            className={styles.retryButton}
          >
            {LABELS.retry}
          </button>
        </div>
      </div>
    );
  }

  const controlsDisabled = hub.loading || hub.controlsDisabled;
  const reportPicker = (
    <ReportTypeSelect
      catalog={hub.catalog}
      reportType={hub.reportType}
      onReportTypeChange={hub.setReportType}
      disabled={controlsDisabled}
      disabledHint={hub.filterHint}
    />
  );
  const loadAction = (
    <DisabledActionHint
      disabled={hub.loadDisabled}
      message={hub.loadHint}
      className={styles.loadAction}
      block
    >
      <Button
        type="button"
        className={styles.loadButton}
        onClick={hub.loadFirstPage}
        loading={hub.loading}
        disabled={hub.loadDisabled}
      >
        {LABELS.reportLoad}
      </Button>
    </DisabledActionHint>
  );

  return (
    <div className={styles.pageContent}>
      <div>
        <header className={styles.header}>
          {heading}
          <WorkspaceFilterToolbar
            id="reports"
            drawer={hub.drawer}
            activeFilterCount={hub.activeCount}
            onClear={hub.clearFilters}
            className={styles.filterToolbar}
          />
          <div className={styles.headerExport}>
            <ReportExportMenu
              disabled={hub.exportDisabled}
              disabledHint={hub.exportHint}
              controlsDisabled={hub.controlsDisabled}
              onExcel={hub.exportExcel}
              onCsv={hub.exportCsv}
              onPdf={hub.exportPdf}
            />
          </div>
        </header>
        {hub.dateError && (
          <p role="status" className={styles.dateError}>
            {hub.dateError}
          </p>
        )}
        <ReportExportStatus
          className={styles.exportStatus}
          exportingFormat={hub.exportingFormat}
          error={hub.exportError}
          message={hub.message}
          controlsDisabled={hub.controlsDisabled}
        />

        <ReportFilterBar
          reportPicker={reportPicker}
          loadAction={loadAction}
          hasReport={Boolean(hub.selected)}
          currentOnly={hub.selected?.currentOnly}
          drawer={hub.drawer}
          from={hub.from}
          to={hub.to}
          onFromChange={hub.setFrom}
          onToChange={hub.setTo}
          vendorId={hub.vendorId}
          onVendorIdChange={hub.setVendorId}
          showVendorFilter={hub.showVendorFilter}
          category={hub.category}
          onCategoryChange={hub.setCategory}
          statusFilter={hub.statusFilter}
          status={hub.status}
          onStatusChange={hub.setStatus}
          controlsDisabled={controlsDisabled}
          filterHint={hub.filterHint}
        />
      </div>

      {hub.showIntro ? (
        <EmptyState
          message={LABELS.reportsStartMessage}
          icon={FileChartColumn}
          actionLabel={
            hub.drawer.isOpen ? undefined : LABELS.reportsOpenFilters
          }
          onAction={hub.drawer.open}
        />
      ) : (
        <ReportTable
          onRetry={hub.retry}
          result={hub.result}
          reportLabel={hub.loadedReportName}
          loading={hub.loading}
          error={hub.error}
          onPageChange={hub.setPage}
        />
      )}
    </div>
  );
}
