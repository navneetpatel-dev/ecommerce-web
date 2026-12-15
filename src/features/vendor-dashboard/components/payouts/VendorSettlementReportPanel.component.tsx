"use client";

import { Receipt } from "lucide-react";
import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { Button } from "@/shared/components/ui/button";
import { ButtonGroup } from "@/shared/components/ui/button-group";
import { LABELS } from "@/shared/constants/labels";
import { ReportExportButtons, ReportExportStatus } from "@/features/reports";
import { reportPanelStyles as styles } from "@/shared/styles/forms/reportPanel.styles";
import { useVendorSettlementReportPanel } from "../../hooks/payouts/useVendorSettlementReportPanel.hook";
import { SettlementSummaryDl } from "./VendorSettlementReportPanel/SettlementSummaryDl.component";
import { SETTLEMENT_MESSAGE_MUTED } from "../../styles/payouts/vendorSettlementReportPanel.styles";

export function VendorSettlementReportPanel({
  targetVendorId,
}: { targetVendorId?: string } = {}) {
  const {
    vendorId,
    from,
    setFrom,
    to,
    setTo,
    loading,
    controlsDisabled,
    exportingFormat,
    error,
    message,
    summary,
    filterHint,
    handleLoadClick,
    exportExcel,
    exportCsv,
    exportPdf,
  } = useVendorSettlementReportPanel(targetVendorId);

  const isLoadDisabled = loading || !vendorId || controlsDisabled;
  const loadButtonHint = controlsDisabled
    ? filterHint
    : !vendorId
      ? LABELS.reportExportLoadReportFirst
      : "";

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.iconWrapper}>
            <Receipt className={styles.icon} aria-hidden />
          </div>
          <h2 className={styles.title}>{LABELS.settlementReports}</h2>
        </div>
      </header>
      <div className={styles.filterCard}>
        <div className={styles.filterFlex}>
          <DateRangeFields
            from={from}
            to={to}
            onFromChange={setFrom}
            onToChange={setTo}
            fromId="vendor-report-from"
            toId="vendor-report-to"
            disabled={controlsDisabled}
            disabledHint={filterHint}
          />
          <ButtonGroup align="start" className={styles.buttonGroup}>
            <DisabledActionHint
              disabled={isLoadDisabled}
              message={loadButtonHint}
              block
              className={styles.buttonHintWrapper}
            >
              <Button
                type="button"
                fullWidth="mobile"
                onClick={handleLoadClick}
                disabled={isLoadDisabled}
              >
                {LABELS.reportLoad}
              </Button>
            </DisabledActionHint>
            <ReportExportButtons
              grouped={false}
              controlsDisabled={controlsDisabled}
              exportingFormat={exportingFormat}
              statusMessage={message}
              disabled={!vendorId || !summary}
              blockedHint={LABELS.reportExportLoadReportFirst}
              onExportExcel={exportExcel}
              onExportCsv={exportCsv}
              onExportPdf={exportPdf}
            />
          </ButtonGroup>
        </div>
      </div>

      <ReportExportStatus
        message={message}
        error={error}
        exportingFormat={exportingFormat}
        controlsDisabled={controlsDisabled}
      />
      {loading ? (
        <p className={SETTLEMENT_MESSAGE_MUTED}>{LABELS.loading}</p>
      ) : null}
      {!loading && !error && !summary ? (
        <p className={SETTLEMENT_MESSAGE_MUTED}>{LABELS.noReportData}</p>
      ) : null}

      {summary ? <SettlementSummaryDl summary={summary} /> : null}
    </section>
  );
}
