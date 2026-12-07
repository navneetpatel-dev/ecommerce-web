"use client";

import { Check, CircleX, Truck } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { FormFieldFrame } from "@/shared/components/forms";
import { LABELS } from "@/shared/constants/labels";
import { useSellerPartActions } from "../../../hooks/orders/useSellerPartActions.hook";
import { sellerPartActionsStyles as styles } from "../../../styles/orders/sellerPartActions.styles";
import { AdminConfirmAction } from "../../shared/AdminConfirmAction.component";

interface SellerPartActionsProps {
  orderId: string;
  subOrderId: string;
  onChanged?: () => void;
  status?: string;
  trackingNumber?: string | null;
  sellerSuspended?: boolean;
}

/** Fulfillment and tracking controls for an individual seller part. */
export function SellerPartActions({
  orderId,
  subOrderId,
  onChanged,
  status,
  trackingNumber,
  sellerSuspended = true,
}: SellerPartActionsProps) {
  const part = useSellerPartActions(
    orderId,
    subOrderId,
    onChanged,
    trackingNumber ?? "",
  );
  const correctingTracking = status === "SHIPPED";
  const error = part.error ? (
    <p role="alert" className={styles.error}>
      {part.error}
    </p>
  ) : null;

  return (
    <div className={styles.box}>
      {sellerSuspended ? (
        <p className={styles.note}>{LABELS.sellerSuspendedPart}</p>
      ) : null}
      <div className={styles.row}>
        <FormFieldFrame
          label={LABELS.shipmentTrackingNumber}
          className={styles.field}
        >
          <Input
            maxLength={120}
            value={part.tracking}
            onChange={part.onTrackingChange}
          />
        </FormFieldFrame>
        <Button
          type="button"
          size="sm"
          loading={part.shipping}
          disabled={
            part.cannotShip ||
            (correctingTracking && part.tracking.trim() === trackingNumber)
          }
          onClick={part.ship}
        >
          <Truck aria-hidden />
          <span>
            {correctingTracking
              ? LABELS.updateTrackingNumber
              : LABELS.markShipped}
          </span>
        </Button>
        {status === "PENDING" ? (
          <AdminConfirmAction
            label={LABELS.confirm}
            icon={Check}
            dialogVariant="success"
            inline
            title="Confirm seller part?"
            description="Confirm only this seller’s part of the order."
            onConfirm={part.confirm}
          />
        ) : null}
        {!correctingTracking ? (
          <AdminConfirmAction
            label={LABELS.cancelSubOrder}
            icon={CircleX}
            tone="danger"
            dialogVariant="danger"
            inline
            title={LABELS.confirmCancelSubOrderTitle}
            description={LABELS.confirmCancelSubOrderBody}
            onConfirm={part.cancel}
          />
        ) : null}
      </div>
      {error}
    </div>
  );
}
