"use client";

import { LABELS } from "@/shared/constants/labels";
import type { ReturnRequest } from "@/shared/api/types";
import type { DataTableProps } from "@/shared/types/data-table/types";
import {
  useVendorReturnsTablePresentation,
  type VendorReturnRowViewModel,
} from "../../hooks/returns/useVendorReturnsTablePresentation.hook";
import { VendorDataTable } from "../shared/VendorDataTable.component";
import { VendorReturnRestockAction } from "./VendorReturnsTable/VendorReturnRestockAction.component";
import { vendorReturnColumns } from "./VendorReturnsTable/vendorReturnColumns";

type VendorReturnsTableProps = Pick<
  DataTableProps<VendorReturnRowViewModel>,
  | "loading"
  | "refreshing"
  | "error"
  | "onRefresh"
  | "pagination"
  | "emptyMessage"
> & {
  returns?: ReturnRequest[];
};

const emptyReturns: ReturnRequest[] = [];
const getReturnId = (row: VendorReturnRowViewModel) => row.id;
const renderActionCell = (row: VendorReturnRowViewModel, inline: boolean) => (
  <VendorReturnRestockAction row={row} inline={inline} />
);

export function VendorReturnsTable({
  returns = emptyReturns,
  ...table
}: VendorReturnsTableProps) {
  const { rows } = useVendorReturnsTablePresentation(returns);

  return (
    <VendorDataTable
      {...table}
      ariaLabel={LABELS.returnsPageTitle}
      tableId="vendor-returns"
      exportFilename="vendor-returns"
      rows={rows}
      columns={vendorReturnColumns}
      getRowId={getReturnId}
      renderActionCell={renderActionCell}
    />
  );
}
