import type { ReturnRequest } from "@/shared/api/types";
import type { DataTableColumn } from "@/shared/components/DataTable";
import { LABELS } from "@/shared/constants/labels";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatInr, shortOrderId } from "@/shared/utils/formatting/orderFormat";
import {
  formatReasonLabel,
  formatStatusLabel,
} from "@/shared/utils/formatting/formatStatus";
import { customerNumberedExport } from "@/shared/hooks/exports/useCustomerListExport.hook";
import { returnsApi } from "../../api/returns/returns.api";

export const fetchCustomerReturnExportPage = customerNumberedExport(
  returnsApi.list,
);

export const customerReturnExportColumns: DataTableColumn<ReturnRequest>[] = [
  {
    id: "returnReference",
    header: LABELS.returnReference,
    exportValue: (row) => row.returnReference || `RET-${shortOrderId(row.id)}`,
  },
  {
    id: "orderReference",
    header: LABELS.orderReference,
    exportValue: (row) => row.orderReference || LABELS.emptyCell,
  },
  {
    id: "productName",
    header: LABELS.productName,
    exportValue: (row) => row.productName || LABELS.emptyCell,
  },
  {
    id: "reason",
    header: LABELS.reason,
    exportValue: (row) => row.reason || formatReasonLabel(row.reasonCode),
  },
  {
    id: "status",
    header: LABELS.status,
    exportValue: (row) => formatStatusLabel(row.status),
  },
  {
    id: "refundAmount",
    header: "Refund amount",
    exportValue: (row) => formatInr(row.refundAmount),
  },
  {
    id: "refundStatus",
    header: "Refund status",
    exportValue: (row) =>
      row.refundStatus ? formatStatusLabel(row.refundStatus) : LABELS.emptyCell,
  },
  {
    id: "creditNoteNumber",
    header: "Credit note",
    exportValue: (row) => row.creditNoteNumber || LABELS.emptyCell,
  },
  {
    id: "createdAt",
    header: LABELS.createdAt,
    exportValue: (row) => formatDateTime(row.createdAt),
  },
];
