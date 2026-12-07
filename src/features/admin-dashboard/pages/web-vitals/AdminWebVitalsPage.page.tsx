"use client";

import { filterFieldGridStyles } from "@/shared/styles/filters/filterFieldGrid.styles";

import type { ChangeEvent } from "react";

import { Gauge } from "lucide-react";
import { useAdminWebVitalsPage } from "../../hooks/web-vitals/useAdminWebVitalsPage.hook";
import { DateRangeFields } from "@/shared/components/forms/DateRangeFields.component";
import { FormFieldFrame } from "@/shared/components/forms";
import { CollapsibleTableFilters } from "@/shared/components/filters";
import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import { DataTable, type DataTableColumn } from "@/shared/components/DataTable";
import type { WebVitalSummaryRow } from "../../api/web-vitals/webVitals.api";
import { LABELS } from "@/shared/constants/labels";
import { adminPagesStyles } from "../shared/adminPages.styles";

/** CLS is ingested scaled by 1000 (see web/src/shared/utils/webVitals.ts); undo that for display. */
function displayValue(name: string, value: number): string {
  if (name === "CLS") return (value / 1000).toFixed(3);
  return `${Math.round(value)} ms`;
}

function getDetailRecord(row: WebVitalSummaryRow) {
  return Promise.resolve({ ...row, p75: displayValue(row.name, row.p75) });
}

export function AdminWebVitalsPage() {
  const page = useAdminWebVitalsPage();

  const handlePathChange = (event: ChangeEvent<HTMLInputElement>) =>
    page.setPath(event.target.value);

  const columns: DataTableColumn<WebVitalSummaryRow>[] = [
    {
      id: "metric",
      header: LABELS.webVitalsColMetric,
      className: adminPagesStyles.colMetric,
      cell: (row) => row.name,
    },
    {
      id: "page",
      accessor: "path",
      header: LABELS.webVitalsColPage,
      className: adminPagesStyles.colMuted,
      truncate: false,
      cell: (row) => row.path,
    },
    {
      id: "p75",
      header: LABELS.webVitalsColP75,
      className: adminPagesStyles.colInkMedium,
      cell: (row) => displayValue(row.name, row.p75),
    },
    {
      id: "samples",
      accessor: "sampleCount",
      header: LABELS.webVitalsColSamples,
      className: adminPagesStyles.colMuted,
      cell: (row) => row.sampleCount,
    },
  ];

  const activeCount =
    (page.path.trim() ? 1 : 0) + (page.from ? 1 : 0) + (page.to ? 1 : 0);
  const handleClear = () => {
    page.setPath("");
    page.setFrom("");
    page.setTo("");
  };

  return (
    <div className={adminPagesStyles.stack6}>
      <header className={adminPagesStyles.stack1}>
        <div className={adminPagesStyles.flexGap2}>
          <Gauge className={adminPagesStyles.iconBrandMd} aria-hidden="true" />
          <h1 className={adminPagesStyles.pageHeadingLg}>{LABELS.webVitals}</h1>
        </div>
        <p className={adminPagesStyles.hintMax2xl}>{LABELS.webVitalsHint}</p>
      </header>

      <CollapsibleTableFilters activeCount={activeCount} onClear={handleClear}>
        <div className={filterFieldGridStyles.four}>
          <DateRangeFields
            layout="inline"
            from={page.from}
            to={page.to}
            onFromChange={page.setFrom}
            onToChange={page.setTo}
            fromId="web-vitals-from"
            toId="web-vitals-to"
          />
          <FormFieldFrame
            label={LABELS.webVitalsPathFilterLabel}
            htmlFor="web-vitals-path"
          >
            <Input
              id="web-vitals-path"
              maxLength={255}
              value={page.path}
              onChange={handlePathChange}
              placeholder={LABELS.webVitalsPathFilterPlaceholder}
            />
          </FormFieldFrame>
          <div className="flex items-end gap-2">
            <Button
              type="button"
              loading={page.loading}
              onClick={page.reload}
              className={adminPagesStyles.actionButtonH11}
            >
              {LABELS.webVitalsLoad}
            </Button>
          </div>
        </div>
      </CollapsibleTableFilters>

      <DataTable
        detailPresentation="metric"
        ariaLabel={LABELS.webVitalsTableAria}

        columns={columns}
        rows={page.rows}
        fetchRowDetail={getDetailRecord}
        loading={page.loading}
        error={page.error}
        emptyMessage={LABELS.webVitalsEmpty}
        getRowId={(row) => `${row.name}:${row.path}`}
        rowDetails
        showViewButton
      />
    </div>
  );
}
