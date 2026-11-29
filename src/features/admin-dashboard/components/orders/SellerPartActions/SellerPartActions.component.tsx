"use client";

import { CircleX, Truck } from "lucide-react";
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
}

/** Ship with a tracking number, or cancel, a suspended seller's open part. */
export function SellerPartActions({
  orderId,
  subOrderId,
  onChanged,
}: SellerPartActionsProps) {
  const part = useSellerPartActions(orderId, subOrderId, onChanged);
  const error = part.error ? (
    <p role="alert" className={styles.error}>
      {part.error}
    </p>
  ) : null;

  return (
    <div className={styles.box}>
      <p className={styles.note}>{LABELS.sellerSuspendedPart}</p>
      <div className={styles.row}>
        <FormFieldFrame
          label={LABELS.shipmentTrackingNumber}
          className={styles.field}
        >
          <Input value={part.tracking} onChange={part.onTrackingChange} />
        </FormFieldFrame>
        <Button
          type="button"
          size="sm"
          loading={part.shipping}
          disabled={part.cannotShip}
          onClick={part.ship}
        >
          <Truck aria-hidden />
          <span>{LABELS.markShipped}</span>
        </Button>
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
      </div>
      {error}
    </div>
  );
}
