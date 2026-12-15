import type { DataTableColumn } from "@/shared/components/DataTable";
import { LABELS } from "@/shared/constants/labels";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { type SupportTicket } from "../../api/list/supportTickets.types";
import {
  TICKET_CATEGORY_LABEL,
  TICKET_PRIORITY_LABEL,
  TICKET_STATUS_LABEL,
} from "../detail/labels";

export const customerTicketExportColumns: DataTableColumn<SupportTicket>[] = [
  { id: "ticketNumber", header: LABELS.ticketNumber, accessor: "ticketNumber" },
  { id: "subject", header: "Subject", accessor: "subject" },
  {
    id: "description",
    header: "Description",
    exportValue: (row) => row.description || LABELS.emptyCell,
  },
  {
    id: "category",
    header: LABELS.category,
    exportValue: (row) => TICKET_CATEGORY_LABEL[row.category],
  },
  {
    id: "priority",
    header: "Priority",
    exportValue: (row) => TICKET_PRIORITY_LABEL[row.priority],
  },
  {
    id: "status",
    header: LABELS.status,
    exportValue: (row) => TICKET_STATUS_LABEL[row.status],
  },
  {
    id: "createdAt",
    header: LABELS.createdAt,
    exportValue: (row) => formatDateTime(row.createdAt),
  },
  {
    id: "updatedAt",
    header: "Updated",
    exportValue: (row) => formatDateTime(row.updatedAt),
  },
];
