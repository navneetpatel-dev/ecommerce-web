"use client";

import { RecordDetailRowAction } from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { LABELS } from "@/shared/constants/labels";
import type { PayoutEntry } from "@/shared/api/types";
import type {
  DataTableColumn,
  DataTableProps,
} from "@/shared/types/data-table/types";
import { VendorDataTable } from "../../shared/VendorDataTable.component";
import {
  usePayoutsTablePresentation,
  type PayoutRowViewModel,
} from "../../../hooks/payouts/usePayoutsTablePresentation.hook";

const columns: DataTableColumn<PayoutRowViewModel>[] = [
  { id: "period", header: "Period", accessor: "periodLabel" },
  { id: "amount", header: LABELS.amount, accessor: "amountLabel" },
  {
    id: "status",
    header: LABELS.status,
    cell: (row) => <StatusBadge status={row.status} />,
    exportValue: (row) => row.status,
  },
  { id: "details", header: "Payment details", accessor: "detailsLabel" },
  {
    id: "breakdown",
    header: "Settlement breakdown",
    accessor: "breakdownLabel",
    mobileLayout: "wide",
  },
];

const getRowId = (row: PayoutRowViewModel) => row.id;
const renderActions = (row: PayoutRowViewModel) =>
  row.record ? (
    <RecordDetailRowAction detailPresentation="payout" record={row.record} />
  ) : null;

type PayoutsTableProps = Pick<
  DataTableProps<PayoutRowViewModel>,
  "loading" | "refreshing" | "error" | "onRefresh" | "pagination"
> & {
  payouts?: { items?: PayoutEntry[] };
};

export function PayoutsTable({ payouts, ...table }: PayoutsTableProps) {
  const { rows } = usePayoutsTablePresentation(payouts);

  return (
    <VendorDataTable
      {...table}
      ariaLabel={LABELS.payouts}
      tableId="vendor-payouts"
      exportFilename="vendor-payouts"
      columns={columns}
      rows={rows}
      getRowId={getRowId}
      actions={renderActions}
      emptyMessage={LABELS.noPayoutsYet}
    />
  );
}
