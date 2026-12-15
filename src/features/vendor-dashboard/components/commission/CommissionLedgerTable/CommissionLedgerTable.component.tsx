"use client";

import { RecordDetailRowAction } from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { LABELS } from "@/shared/constants/labels";
import type {
  DataTableColumn,
  DataTableProps,
} from "@/shared/types/data-table/types";
import { VendorDataTable } from "../../shared/VendorDataTable.component";
import {
  useCommissionLedgerPresentation,
  type Commission,
  type CommissionRowViewModel,
} from "../../../hooks/commission/useCommissionLedgerPresentation.hook";

const columns: DataTableColumn<CommissionRowViewModel>[] = [
  { id: "date", header: "Date", accessor: "dateLabel" },
  { id: "sale", header: "Sale Amount", accessor: "saleAmountLabel" },
  { id: "rate", header: "Rate", accessor: "rateLabel" },
  { id: "commission", header: "Commission", accessor: "commissionAmountLabel" },
  { id: "gst", header: "GST on Sale", accessor: "gstAmountLabel" },
  { id: "tdsAmount", header: "TDS Amount", accessor: "tdsAmountLabel" },
  { id: "tdsRate", header: "TDS Rate", accessor: "tdsRateLabel" },
  {
    id: "status",
    header: LABELS.status,
    cell: (row) => <StatusBadge status={row.status} />,
    exportValue: (row) => row.status,
  },
];

const getRowId = (row: CommissionRowViewModel) => row.id;
const renderActions = (row: CommissionRowViewModel) =>
  row.record ? (
    <RecordDetailRowAction
      detailPresentation="commission"
      record={row.record}
    />
  ) : null;

type CommissionLedgerTableProps = Pick<
  DataTableProps<CommissionRowViewModel>,
  "loading" | "refreshing" | "error" | "onRefresh" | "pagination"
> & {
  commissions?: { items?: Commission[] };
};

export function CommissionLedgerTable({
  commissions,
  ...table
}: CommissionLedgerTableProps) {
  const { rows } = useCommissionLedgerPresentation(commissions);

  return (
    <VendorDataTable
      {...table}
      ariaLabel="Commission ledger"
      tableId="vendor-commissions"
      exportFilename="vendor-commissions"
      columns={columns}
      rows={rows}
      getRowId={getRowId}
      actions={renderActions}
      emptyMessage="No commission records found."
    />
  );
}
