"use client";

import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import type { ReturnRequest } from "@/shared/api/types";
import { Button } from "@/shared/components/ui/button";
import {
  ViewDetailsDialog,
  ViewDetailsFacts,
  ViewDetailsSection,
} from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { viewDetailsStyles as styles } from "@/shared/styles/dialogs/viewDetails.styles";
import { PATHS } from "@/shared/constants/paths/paths";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { useViewDetailsState } from "@/shared/hooks/dialogs/useViewDetailsState.hook";
import { useReturn } from "../../api/returns/returns.queries";

function ReturnProgress({ record }: { record: ReturnRequest }) {
  const events = [
    { label: "Item received", date: record.receivedAt },
    { label: "Replacement dispatched", date: record.replacementShippedAt },
    { label: "Replacement delivered", date: record.replacementDeliveredAt },
    { label: "Return resolved", date: record.resolvedAt },
  ].flatMap(({ label, date }) => (date ? [{ label, date }] : []));
  events.sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
  if (record.createdAt)
    events.unshift({ label: "Return requested", date: record.createdAt });

  if (!events.length) return null;
  return (
    <ViewDetailsSection title="Return progress">
      <ol className={styles.timeline}>
        {events.map(({ label, date }) => (
          <li key={label} className={styles.event}>
            <p className={styles.eventLabel}>{label}</p>
            <time className={styles.eventDate} dateTime={date}>
              {formatDateTime(date)}
            </time>
          </li>
        ))}
      </ol>
    </ViewDetailsSection>
  );
}

export function ReturnQuickView({ record }: { record: ReturnRequest }) {
  const view = useViewDetailsState();
  const detail = useReturn(view.open ? record.id : "");
  const active = detail.data ?? record;
  const isExchange = active.type === "EXCHANGE";
  const title = active.returnReference
    ? `Return #${active.returnReference.replace(/^#/, "")}`
    : "Return details";
  const handleRetry = () => {
    void detail.refetch();
  };
  const refund = [
    {
      label: "Status",
      value:
        active.refundStatus && active.refundStatus !== "NONE"
          ? formatStatusLabel(active.refundStatus)
          : null,
    },
    {
      label: "Refund method",
      value: active.refundMethod
        ? formatStatusLabel(active.refundMethod)
        : null,
    },
    {
      label: "Merchandise refund",
      value:
        active.refundMerchandiseAmount != null
          ? formatInr(active.refundMerchandiseAmount)
          : null,
    },
    {
      label: "Tax refund",
      value:
        active.refundTaxAmount != null
          ? formatInr(active.refundTaxAmount)
          : null,
    },
    {
      label: "Shipping refund",
      value: active.shippingRefundAmount
        ? formatInr(active.shippingRefundAmount)
        : null,
    },
    {
      label: "Return shipping fee",
      value: active.returnShippingFeeAmount
        ? formatInr(active.returnShippingFeeAmount)
        : null,
    },
    {
      label: "Wallet refund",
      value: active.walletRefundAmount
        ? formatInr(active.walletRefundAmount)
        : null,
    },
    {
      label: "Original payment refund",
      value: active.razorpayRefundAmount
        ? formatInr(active.razorpayRefundAmount)
        : null,
    },
    {
      label: "Refund total",
      value:
        active.refundAmount != null ? formatInr(active.refundAmount) : null,
    },
  ].filter(({ value }) => value !== null);
  const description = [
    active.productName,
    active.orderReference
      ? `Order #${active.orderReference.replace(/^#/, "")}`
      : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <ViewDetailsDialog
      open={view.open}
      onOpenChange={view.setOpen}
      trigger={
        <Button type="button" variant="outline" size="sm">
          View return details
        </Button>
      }
      icon={RotateCcw}
      title={title}
      description={description || undefined}
      headerExtra={
        <StatusBadge
          status={active.status}
          label={formatStatusLabel(active.status)}
        />
      }
      footer={
        <div className={styles.footer}>
          <Button asChild>
            <Link href={PATHS.myReturn(record.id)}>Open full return</Link>
          </Button>
        </div>
      }
    >
      {detail.isError ? (
        <div role="alert" className={styles.alert}>
          Could not refresh return details.
          <Button type="button" onClick={handleRetry}>
            Retry
          </Button>
        </div>
      ) : null}
      {detail.isLoading ? <p role="status">Loading return details…</p> : null}
      <div className={styles.grid}>
        {refund.length ? (
          <ViewDetailsSection title="Refund details">
            <ViewDetailsFacts facts={refund} />
          </ViewDetailsSection>
        ) : null}
        <ReturnProgress record={active} />
      </div>
      <ViewDetailsSection
        title={isExchange ? "Exchange details" : "Request details"}
      >
        <ViewDetailsFacts
          facts={[
            {
              label: "Reason",
              value: active.reason || formatStatusLabel(active.reasonCode),
            },
            ...(active.replacementTrackingNumber
              ? [
                  {
                    label: "Replacement tracking",
                    value: active.replacementTrackingNumber,
                  },
                ]
              : []),
            ...(active.rejectionReason
              ? [{ label: "Decision", value: active.rejectionReason }]
              : []),
          ]}
        />
        {active.refundCustomerMessage ? (
          <p>{active.refundCustomerMessage}</p>
        ) : null}
      </ViewDetailsSection>
    </ViewDetailsDialog>
  );
}
