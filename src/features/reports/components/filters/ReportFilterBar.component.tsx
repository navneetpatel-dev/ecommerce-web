"use client";

import {
  WorkspaceFilterPanel,
  type WorkspaceFilterDrawerState,
} from "@/shared/components/filters/WorkspaceFilterControls.component";
import type { ReactNode } from "react";
import type { CategoryOptionData } from "@/features/products";
import { ReportStatusSelect } from "./ReportStatusSelect.component";
import { LABELS } from "@/shared/constants/labels";
import { cn } from "@/shared/utils/dom/cn";
import { ReportFilterTextField } from "./ReportFilterTextField.component";
import { ReportVendorSelect } from "./ReportVendorSelect.component";
import { ReportDateFilters } from "./ReportDateFilters.component";
import { ReportCategorySelect } from "./ReportCategorySelect.component";
import { reportFilterBarStyles as styles } from "../../styles/filters/reportFilterBar.styles";

interface ReportFilterBarProps {
  reportPicker: ReactNode;
  loadAction: ReactNode;
  hasReport: boolean;
  currentOnly?: boolean;
  drawer: WorkspaceFilterDrawerState;
  from: string;
  to: string;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  vendorId: string;
  onVendorIdChange: (value: string) => void;
  showVendorFilter: boolean;
  category: CategoryOptionData | null;
  onCategoryChange: (value: CategoryOptionData | null) => void;
  statusFilter?: readonly string[] | "action";
  status: string;
  onStatusChange: (value: string) => void;
  controlsDisabled: boolean;
  filterHint: string;
}

export function ReportFilterBar({
  reportPicker,
  loadAction,
  hasReport,
  currentOnly,
  drawer,
  from,
  to,
  onFromChange,
  onToChange,
  vendorId,
  onVendorIdChange,
  showVendorFilter,
  category,
  onCategoryChange,
  statusFilter,
  status,
  onStatusChange,
  controlsDisabled,
  filterHint,
}: ReportFilterBarProps) {
  const filtersDisabled = !hasReport || controlsDisabled;
  const disabledHint = hasReport
    ? filterHint
    : LABELS.reportSelectToEnableFilters;

  return (
    <WorkspaceFilterPanel
      id="reports"
      drawer={drawer}
      mobileFooter={loadAction}
    >
      <div className={styles.sections}>
        <div className={styles.reportAndDates}>
          {reportPicker}
          <ReportDateFilters
            currentOnly={currentOnly}
            from={from}
            to={to}
            onFromChange={onFromChange}
            onToChange={onToChange}
            disabled={filtersDisabled}
            disabledHint={disabledHint}
          />
        </div>
        {!hasReport && (
          <p className={styles.fieldHint}>
            {LABELS.reportSelectToEnableFilters}
          </p>
        )}

        <div
          className={cn(
            styles.fields,
            showVendorFilter ? styles.threeFields : styles.twoFields,
          )}
        >
          {showVendorFilter && (
            <ReportVendorSelect
              value={vendorId}
              onChange={onVendorIdChange}
              disabled={filtersDisabled}
              disabledHint={disabledHint}
            />
          )}

          <ReportCategorySelect
            value={category}
            onChange={onCategoryChange}
            disabled={filtersDisabled}
            disabledHint={disabledHint}
          />

          {statusFilter === "action" ? (
            <ReportFilterTextField
              id="report-action"
              label={LABELS.action}
              value={status}
              disabled={filtersDisabled}
              disabledHint={disabledHint}
              onChange={onStatusChange}
            />
          ) : (
            <ReportStatusSelect
              options={statusFilter ?? []}
              value={status}
              disabled={filtersDisabled || !statusFilter?.length}
              disabledHint={disabledHint || LABELS.reportStatusUnavailable}
              hint={
                hasReport && !statusFilter?.length
                  ? LABELS.reportStatusUnavailable
                  : undefined
              }
              onChange={onStatusChange}
            />
          )}
        </div>
        <div className={styles.desktopActions}>{loadAction}</div>
      </div>
    </WorkspaceFilterPanel>
  );
}
