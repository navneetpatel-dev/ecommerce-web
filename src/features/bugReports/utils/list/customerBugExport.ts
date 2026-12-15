import type { DataTableColumn } from "@/shared/components/DataTable";
import { LABELS } from "@/shared/constants/labels";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { type BugReport } from "../../api/list/bugReports.types";
import {
  BUG_MODULE_LABEL,
  BUG_SEVERITY_LABEL,
  BUG_STATUS_LABEL,
} from "../detail/labels";

export const customerBugExportColumns: DataTableColumn<BugReport>[] = [
  { id: "reportNumber", header: "Report ID", accessor: "reportNumber" },
  { id: "title", header: "Title", accessor: "title" },
  {
    id: "description",
    header: "Description",
    exportValue: (row) => row.description || LABELS.emptyCell,
  },
  {
    id: "stepsToReproduce",
    header: "Steps to reproduce",
    exportValue: (row) => row.stepsToReproduce || LABELS.emptyCell,
  },
  {
    id: "affectedModule",
    header: "Affected module",
    exportValue: (row) => BUG_MODULE_LABEL[row.affectedModule],
  },
  {
    id: "severity",
    header: "Severity",
    exportValue: (row) =>
      row.severity ? BUG_SEVERITY_LABEL[row.severity] : LABELS.emptyCell,
  },
  {
    id: "status",
    header: LABELS.status,
    exportValue: (row) => BUG_STATUS_LABEL[row.status],
  },
  {
    id: "createdAt",
    header: LABELS.createdAt,
    exportValue: (row) => formatDateTime(row.createdAt),
  },
];
