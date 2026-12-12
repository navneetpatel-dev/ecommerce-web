import { memo } from "react";
import { TableBody } from "@/shared/components/ui/table";
import type { SubOrderRow } from "../../../types/orders/vendorOrders.types";
import { VendorOrdersTableRow } from "./VendorOrdersTableRow.component";

interface VendorOrdersTableBodyProps {
  targetVendorId?: string;
  rows: SubOrderRow[];
  updatingId: string | null;
  statusError: string | null;
  statusErrorId: string | null;
  onSetUpdatingId: (id: string | null) => void;
  onStatusChange: (id: string, status: string, trackingId?: string) => void;
}

export const VendorOrdersTableBody = memo(function VendorOrdersTableBody({
  targetVendorId,
  rows,
  updatingId,
  statusError,
  statusErrorId,
  onSetUpdatingId,
  onStatusChange,
}: VendorOrdersTableBodyProps) {
  return (
    <TableBody>
      {rows.map((row) => (
        <VendorOrdersTableRow
          targetVendorId={targetVendorId}
          key={row.subOrder.id}
          row={row}
          updatingId={updatingId}
          statusError={statusErrorId === row.subOrder.id ? statusError : null}
          onSetUpdatingId={onSetUpdatingId}
          onStatusChange={onStatusChange}
        />
      ))}
    </TableBody>
  );
});
