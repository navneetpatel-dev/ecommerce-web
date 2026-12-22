import type { DataTableColumn } from "@/shared/components/DataTable";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { LABELS } from "@/shared/constants/labels";
import {
  formatOrderTableCreatedAt,
  formatOrderTablePaymentMethod,
  orderDateColumn,
} from "@/shared/utils/orders/orderTableLabels";
import type { SubOrderRow } from "../../../types/orders/vendorOrders.types";
import { formatInr } from "../../../utils/orders/vendorOrderFormat";
import { VendorPackingSlipDialog } from "./VendorPackingSlipDialog.component";
import { ShipmentCell } from "./ShipmentCell.component";
import { ReturnsCell } from "./ReturnsCell.component";

function orderReference({ subOrder }: SubOrderRow) {
  const reference = subOrder.orderReference ?? subOrder.orderId.slice(0, 8);
  return `#${reference.replace(/^#/, "").toUpperCase()}`;
}

function paymentStatus({ subOrder }: SubOrderRow) {
  return subOrder.paymentStatus ?? subOrder.order?.paymentStatus ?? "";
}

export function vendorOrderColumns(
  targetVendorId?: string,
): DataTableColumn<SubOrderRow>[] {
  return [
    {
      id: "orderReference",
      header: LABELS.ordersColumnOrder,
      cell: orderReference,
    },
    {
      id: "taxInvoiceNumber",
      header: LABELS.taxInvoiceNumber,
      pdfWidth: 87,
      cell: ({ subOrder }) =>
        subOrder.taxInvoiceNumber ?? LABELS.taxInvoiceAwaitingDispatch,
    },
    {
      id: "items",
      header: LABELS.ordersColumnItems,
      cell: ({ subOrder }) => (
        <VendorPackingSlipDialog
          subOrder={subOrder}
          targetVendorId={targetVendorId}
        />
      ),
      exportValue: ({ subOrder }) => subOrder.items?.length ?? 0,
    },
    {
      id: "subtotal",
      header: LABELS.subtotal,
      cell: ({ subOrder }) => formatInr(subOrder.subtotal),
    },
    {
      id: "status",
      header: LABELS.status,
      mobileLayout: "status",
      cell: ({ subOrder }) => <StatusBadge status={subOrder.status} />,
      exportValue: ({ subOrder }) => subOrder.status,
    },
    {
      id: "paymentStatus",
      header: LABELS.paymentStatus,
      pdfWidth: 70,
      mobileLayout: "status",
      cell: (row) =>
        paymentStatus(row) ? (
          <StatusBadge status={paymentStatus(row)} />
        ) : (
          LABELS.emptyCell
        ),
      exportValue: paymentStatus,
    },
    {
      id: "paymentMethod",
      header: LABELS.paymentMethod,
      pdfWidth: 75,
      cell: ({ subOrder }) =>
        formatOrderTablePaymentMethod(subOrder.order?.paymentMethod),
    },
    {
      id: "delivery",
      header: LABELS.delivery,
      cell: (row) => <ShipmentCell row={row} />,
      exportValue: ({ subOrder }) => subOrder.shipment?.status ?? "",
    },
    {
      id: "returnPickup",
      header: LABELS.returnPickup,
      cell: (row) => <ReturnsCell row={row} />,
      exportValue: ({ subOrder }) =>
        subOrder.returnRequests?.map((entry) => entry.status).join(", ") ?? "",
    },
    {
      id: "createdAt",
      ...orderDateColumn,
      cell: ({ subOrder }) =>
        formatOrderTableCreatedAt(subOrder.order?.createdAt),
    },
  ];
}
