"use client";

import { Ban } from "lucide-react";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { useCancelCustomerOrder } from "../../hooks/controls/useCancelCustomerOrder.hook";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";

const copy = adminCustomerControlsLabels.orders;

/** Cancel an order that has not shipped, for the customer. */
export function CustomerOrderCancelAction({
  customerId,
  orderId,
}: {
  customerId: string;
  orderId: string;
}) {
  const action = useCancelCustomerOrder(customerId, orderId);
  return (
    <AdminConfirmAction
      inline
      label={copy.cancel}
      icon={Ban}
      dialogVariant="danger"
      tone="danger"
      title={copy.cancelTitle}
      description={copy.cancelBody}
      requireReason
      reasonLabel={copy.cancelReason}
      reasonLimits={ADMIN_REASON_LIMITS}
      onConfirm={action.cancel}
    />
  );
}
