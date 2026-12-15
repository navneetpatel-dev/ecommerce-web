"use client";

import { LABELS } from "@/shared/constants/labels";
import type {
  DataTableColumn,
  DataTableProps,
} from "@/shared/types/data-table/types";
import type { CommissionInvoiceEntry } from "@/features/admin-dashboard";
import {
  useCommissionInvoices,
  type CommissionInvoiceViewModel,
} from "../../../hooks/commission/useCommissionInvoices.hook";
import { VendorDataTable } from "../../shared/VendorDataTable.component";
import { CommissionInvoiceActions } from "./CommissionInvoiceActions.component";

const columns: DataTableColumn<CommissionInvoiceViewModel>[] = [
  { id: "number", header: "Invoice number", accessor: "number" },
  { id: "amount", header: LABELS.amount, accessor: "formattedAmount" },
  { id: "date", header: "Issued on", accessor: "formattedDate" },
];

const getRowId = (invoice: CommissionInvoiceViewModel) => invoice.id;
const emptyInvoices: CommissionInvoiceEntry[] = [];

type CommissionInvoicesTableProps = Pick<
  DataTableProps<CommissionInvoiceViewModel>,
  "loading" | "refreshing" | "error" | "onRefresh" | "pagination"
> & {
  invoices?: CommissionInvoiceEntry[];
};

export function CommissionInvoicesTable({
  invoices = emptyInvoices,
  ...table
}: CommissionInvoicesTableProps) {
  const { invoiceViewModels, handleDownload } = useCommissionInvoices(invoices);
  const renderActions = (invoice: CommissionInvoiceViewModel) => (
    <CommissionInvoiceActions invoice={invoice} onDownload={handleDownload} />
  );

  return (
    <VendorDataTable
      {...table}
      ariaLabel={LABELS.commissionInvoices}
      tableId="vendor-commission-invoices"
      exportFilename="vendor-commission-invoices"
      columns={columns}
      rows={invoiceViewModels}
      getRowId={getRowId}
      actions={renderActions}
      emptyMessage={LABELS.noCommissionInvoicesYet}
    />
  );
}
