"use client";

import { LABELS } from "@/shared/constants/labels";
import type { DataTableProps } from "@/shared/types/data-table/types";
import type {
  SubOrderRow,
  VendorSubOrder,
} from "../../types/orders/vendorOrders.types";
import { useVendorOrdersTable } from "../../hooks/orders/useVendorOrdersTable.hook";
import { VendorDataTable } from "../shared/VendorDataTable.component";
import { vendorOrderColumns } from "./VendorOrdersTable/vendorOrderColumns";

export type { VendorSubOrder } from "../../types/orders/vendorOrders.types";

interface VendorOrdersTableProps extends Pick<
  DataTableProps<SubOrderRow>,
  | "loading"
  | "refreshing"
  | "error"
  | "onRefresh"
  | "pagination"
  | "emptyMessage"
> {
  targetVendorId?: string;
  orders?: VendorSubOrder[];
  updatingId: string | null;
  statusError: string | null;
  statusErrorId: string | null;
  onSetUpdatingId: (id: string | null) => void;
  onStatusChange: (id: string, status: string, trackingId?: string) => void;
}

const emptyOrders: VendorSubOrder[] = [];
const getOrderId = (row: SubOrderRow) => row.subOrder.id;

export function VendorOrdersTable({
  targetVendorId,
  orders = emptyOrders,
  updatingId,
  statusError,
  statusErrorId,
  onSetUpdatingId,
  onStatusChange,
  ...table
}: VendorOrdersTableProps) {
  const { rows, renderActions } = useVendorOrdersTable({
    orders,
    updatingId,
    statusError,
    statusErrorId,
    onSetUpdatingId,
    onStatusChange,
  });
  const renderActionCell = ({ subOrder }: SubOrderRow, inline: boolean) =>
    renderActions(
      subOrder.id,
      subOrder.status,
      Boolean(subOrder.taxInvoiceNumber),
      inline,
    );

  return (
    <VendorDataTable
      {...table}
      ariaLabel={LABELS.orders}
      tableId="vendor-orders"
      exportFilename="vendor-orders"
      columns={vendorOrderColumns(targetVendorId)}
      rows={rows}
      getRowId={getOrderId}
      renderActionCell={renderActionCell}
    />
  );
}
