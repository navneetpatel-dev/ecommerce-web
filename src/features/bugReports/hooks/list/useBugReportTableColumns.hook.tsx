import { useMemo } from "react";
import {
  type DataTableColumn,
  CopyableText,
} from "@/shared/components/DataTable";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { LABELS } from "@/shared/constants/labels";
import { formatOrderDate } from "@/shared/utils/formatting/orderFormat";
import {
  BUG_MODULE_LABEL,
  BUG_SEVERITY_LABEL,
  BUG_STATUS_LABEL,
} from "../../utils/detail/labels";
import type { BugReport } from "../../api/list/bugReports.api";
import { bugReportListStyles } from "../../styles/list/bugReportList.styles";

interface UseBugReportTableColumnsParams {
  showReporter?: boolean;
  showModule?: boolean;
  showSeverity?: boolean;
}

const severityLabel = (row: BugReport) =>
  row.severity ? BUG_SEVERITY_LABEL[row.severity] : LABELS.bugSeverityNone;

export function useBugReportTableColumns({
  showReporter,
  showModule,
  showSeverity,
}: UseBugReportTableColumnsParams): DataTableColumn<BugReport>[] {
  return useMemo(() => {
    const cols: DataTableColumn<BugReport>[] = [
      {
        id: "reportNumber",
        header: LABELS.bugReportNumber,
        exportValue: (row) => row.reportNumber,
        cell: (row) => (
          <CopyableText
            value={row.reportNumber}
            className={bugReportListStyles.reportNumberCell}
          />
        ),
        className: bugReportListStyles.reportNumberCol,
      },
      {
        id: "title",
        header: LABELS.bugTitle,
        exportValue: (row) => row.title,
        cell: (row) => (
          <span className={bugReportListStyles.titleCell}>{row.title}</span>
        ),
      },
    ];

    if (showReporter) {
      cols.push({
        id: "reporterName",
        header: LABELS.bugReporter,
        cell: (row: BugReport) => row.reporterName || LABELS.emptyCell,
      });
    }

    if (showModule) {
      cols.push({
        id: "affectedModule",
        header: LABELS.bugAffectedModule,
        cell: (row: BugReport) => BUG_MODULE_LABEL[row.affectedModule],
      });
    }

    if (showSeverity) {
      cols.push({
        id: "severity",
        header: LABELS.bugSeverity,
        exportValue: severityLabel,
        cell: (row: BugReport) => (
          <StatusBadge
            status={row.severity ?? "NONE"}
            label={severityLabel(row)}
          />
        ),
      });
    }

    cols.push(
      {
        id: "status",
        header: LABELS.status,
        exportValue: (row) => BUG_STATUS_LABEL[row.status],
        cell: (row) => (
          <StatusBadge
            status={row.status}
            label={BUG_STATUS_LABEL[row.status]}
          />
        ),
      },
      {
        id: "createdAt",
        header: LABELS.createdAt,
        cell: (row) => formatOrderDate(row.createdAt),
      },
    );

    return cols;
  }, [showReporter, showModule, showSeverity]);
}
