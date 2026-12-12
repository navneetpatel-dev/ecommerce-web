"use client";

import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { TableCardField } from "@/shared/components/DataTable/TableCardField.component";
import { tableCardStyles as styles } from "@/shared/styles/table.styles";
import { cn } from "@/shared/utils/dom/cn";
import { ShipmentCell } from "./ShipmentCell.component";
import { ReturnsCell } from "./ReturnsCell.component";
import { LABELS } from "@/shared/constants/labels";
import type { SubOrderRow } from "../../../types/orders/vendorOrders.types";
import { formatInr } from "../../../utils/orders/vendorOrderFormat";
import { VendorPackingSlipDialog } from "./VendorPackingSlipDialog.component";
import { VENDOR_ORDERS_TABLE_STYLES } from "../../../styles/orders/vendorOrdersTable.styles";

interface VendorSubOrderCardsProps {
  targetVendorId?: string;
  rows: SubOrderRow[];
  updatingId: string | null;
  renderActions: (
    subOrderId: string,
    status: string,
    canDownloadInvoice: boolean,
    inline?: boolean,
  ) => React.ReactNode;
}

/** Below-lg card list for vendor sub-orders (Rule 3 split). */
export function VendorSubOrderCards(props: VendorSubOrderCardsProps) {
  const { rows, updatingId, renderActions, targetVendorId } = props;

  const renderCard = (row: SubOrderRow) => {
    const refCode = (
      row.subOrder.orderReference ?? row.subOrder.orderId.slice(0, 8)
    )
      .replace(/^#/, "")
      .toUpperCase();
    const isEditing = updatingId === row.subOrder.id;

    return (
      <li
        key={row.subOrder.id}
        data-row-focus-key={row.subOrder.id}
        className={styles.card}
      >
        <div
          className={cn(
            styles.headerWithActions,
            !isEditing && styles.expandableHeader,
            !isEditing && styles.headerStatusColumns,
          )}
        >
          <p className={cn(styles.identity, styles.headerIdentity)}>
            {`Order #${refCode}`}
          </p>
          <div className={styles.headerStatus}>
            <StatusBadge status={row.subOrder.status} />
          </div>
          <div
            className={isEditing ? styles.wide : styles.headerActionContents}
            data-card-header-actions=""
          >
            {renderActions(
              row.subOrder.id,
              row.subOrder.status,
              Boolean(row.subOrder.taxInvoiceNumber),
              true,
            )}
          </div>
        </div>
        <dl className={cn(styles.section, styles.metrics)}>
          <TableCardField label={LABELS.subtotal} layout="metric">
            {formatInr(row.subOrder.subtotal)}
          </TableCardField>
          <TableCardField label={LABELS.taxInvoiceNumber}>
            {row.subOrder.taxInvoiceNumber ?? LABELS.taxInvoiceAwaitingDispatch}
          </TableCardField>
        </dl>
        <dl className={cn(styles.section, styles.fields)}>
          <TableCardField label={LABELS.ordersColumnItems} layout="wide">
            <VendorPackingSlipDialog
              subOrder={row.subOrder}
              targetVendorId={targetVendorId}
            />
          </TableCardField>
          <TableCardField label={LABELS.shipment}>
            <ShipmentCell row={row} />
          </TableCardField>
          <TableCardField label="Returns and exchanges">
            <ReturnsCell row={row} />
          </TableCardField>
        </dl>
      </li>
    );
  };

  return (
    <ul className={VENDOR_ORDERS_TABLE_STYLES.cardList}>
      {rows.map(renderCard)}
    </ul>
  );
}
