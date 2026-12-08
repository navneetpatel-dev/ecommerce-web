"use client";

import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import Link from "next/link";
import { Eye, ReceiptText } from "lucide-react";
import type { Order } from "@/shared/api/types";
import { PreviewableMediaImage } from "@/shared/components/ImageGallery/PreviewableMediaImage.component";
import { Button } from "@/shared/components/ui/button";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import {
  ViewDetailsDialog,
  ViewDetailsFacts,
  ViewDetailsSection,
} from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { viewDetailsStyles as styles } from "@/shared/styles/dialogs/viewDetails.styles";
import { PATHS } from "@/shared/constants/paths/paths";
import { formatInr, shortOrderId } from "@/shared/utils/formatting/orderFormat";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { ShipmentAttemptsList } from "../sub-order/SubOrderCard/ShipmentAttemptsList.component";
import { useOrder } from "../../api/orders/orders.queries";
import { useViewDetailsState } from "@/shared/hooks/dialogs/useViewDetailsState.hook";

function OrderShipmentSections({ order }: { order: Order }) {
  return (order.subOrders ?? []).map((shipment) => {
    const parcel = shipment.shipment;
    const facts = [
      {
        label: "Status",
        value: formatStatusLabel(parcel?.status ?? shipment.status),
      },
      { label: "Carrier", value: parcel?.carrier },
      { label: "Tracking number", value: parcel?.trackingNumber },
      {
        label: "Estimated delivery",
        value: parcel?.estimatedDeliveryDate
          ? formatDateTime(parcel.estimatedDeliveryDate)
          : null,
      },
      {
        label: "Delivered",
        value: parcel?.deliveredAt ? formatDateTime(parcel.deliveredAt) : null,
      },
      { label: "Invoice", value: shipment.taxInvoiceNumber },
    ].filter(({ value }) => value);
    return (
      <ViewDetailsSection
        key={shipment.id}
        title={shipment.vendor?.businessName || "Shipment"}
      >
        <ViewDetailsFacts facts={facts} />
        <OrderQuickViewItems items={shipment.items} />
        {parcel?.attempts?.length ? (
          <ShipmentAttemptsList attempts={parcel.attempts} />
        ) : null}
      </ViewDetailsSection>
    );
  });
}

function OrderQuickViewItems({
  items,
}: {
  items: Order["subOrders"][number]["items"];
}) {
  if (!items?.length) return null;
  return (
    <ul className={styles.facts} aria-label="Items">
      {items.map((item) => (
        <li key={item.id} className={styles.row}>
          <div className="flex min-w-0 items-center gap-2">
            {item.imageUrl ? (
              <div className="relative size-10 shrink-0 overflow-hidden rounded-md bg-paper">
                <PreviewableMediaImage
                  src={item.imageUrl}
                  alt={item.productName}
                  sizes="40px"
                  imageClassName="object-cover"
                />
              </div>
            ) : null}
            <span className={styles.label}>
              {item.productName} × {item.quantity}
            </span>
          </div>
          <span className={styles.value}>{formatInr(item.lineTotal)}</span>
        </li>
      ))}
    </ul>
  );
}

export function OrderQuickView({ order }: { order: Order }) {
  const view = useViewDetailsState();
  const detail = useOrder(view.open ? order.id : "");
  const active = detail.data ?? order;
  const reference = (active.orderReference ?? shortOrderId(active.id)).replace(
    /^#/,
    "",
  );
  const itemQuantity =
    active.itemCount ??
    (active.subOrders?.length
      ? active.subOrders.reduce(
          (count, part) =>
            count +
            (part.items ?? []).reduce(
              (units, item) => units + item.quantity,
              0,
            ),
          0,
        )
      : null);
  const handleRetry = () => {
    void detail.refetch();
  };
  const amounts = [
    { label: "Items", value: active.itemsTotal },
    {
      label: "Coupon savings",
      value: active.couponSavings ? -active.couponSavings : null,
    },
    { label: "Shipping", value: active.shippingTotal },
    { label: "Gift wrap", value: active.giftWrapFeeAmount },
    { label: "GST included", value: active.taxTotal },
    { label: "Total", value: active.totalAmount },
  ].flatMap(({ label, value }) =>
    typeof value === "number" ? [{ label, value: formatInr(value) }] : [],
  );
  return (
    <>
      <RowActionButton
        kind="view"
        icon={Eye}
        label="View order details"
        onClick={view.show}
      />
      <ViewDetailsDialog
        open={view.open}
        onOpenChange={view.setOpen}
        icon={ReceiptText}
        title={`Order #${reference}`}
        headerExtra={
          <StatusBadge
            status={active.status}
            label={formatStatusLabel(active.status)}
          />
        }
        description={
          active.createdAt ? formatDateTime(active.createdAt) : undefined
        }
        footer={
          <div className={styles.footer}>
            <Button asChild>
              <Link href={PATHS.order(order.id)}>Open full order</Link>
            </Button>
          </div>
        }
      >
        {detail.isError ? (
          <div role="alert" className={styles.alert}>
            Could not refresh order details.
            <Button type="button" onClick={handleRetry}>
              Retry
            </Button>
          </div>
        ) : null}
        <ViewDetailsSection title="Order overview">
          <ViewDetailsFacts
            summary
            facts={[
              { label: "Order total", value: formatInr(active.totalAmount) },
              {
                label: "Payment",
                value: formatStatusLabel(active.paymentStatus),
              },
              {
                label: "Items",
                value: itemQuantity ?? active.itemSummary ?? "—",
              },
            ]}
          />
        </ViewDetailsSection>
        {detail.isLoading ? (
          <p role="status">Loading shipments and payment details…</p>
        ) : null}
        <OrderShipmentSections order={active} />
        <ViewDetailsSection title="Payment breakdown">
          <ViewDetailsFacts facts={amounts} />
        </ViewDetailsSection>
      </ViewDetailsDialog>
    </>
  );
}
