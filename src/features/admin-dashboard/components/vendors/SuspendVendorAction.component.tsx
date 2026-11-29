"use client";

import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useSuspendVendorAction } from "../../hooks/vendors/useSuspendVendorAction.hook";
import { suspendVendorStyles as styles } from "../../styles/vendors/suspendVendor.styles";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";

interface SuspendVendorActionProps {
  vendorId: string;
  vendorName: string;
  onDone: () => void;
}

/** "Suspend" with its confirmation: what it does, the reason, and their open orders. */
export function SuspendVendorAction({
  vendorId,
  vendorName,
  onDone,
}: SuspendVendorActionProps) {
  const action = useSuspendVendorAction(vendorId, onDone);
  const description = formatLabel(LABELS.confirmSuspendVendorBody, {
    name: vendorName,
  });

  return (
    <AdminConfirmAction
      label={LABELS.suspend}
      dialogVariant="warning"
      tone="neutral"
      title={LABELS.confirmSuspendVendorTitle}
      description={description}
      requireReason
      reasonHint={LABELS.enterSuspendReason}
      onOpen={action.reset}
      onConfirm={action.suspend}
    >
      <div className={styles.choice}>
        <CheckboxField
          id={`suspend-cancel-${vendorId}`}
          checked={action.cancelOrders}
          onCheckedChange={action.setCancelOrders}
          label={LABELS.suspendCancelOrders}
        />
        <p className={styles.hint}>{LABELS.suspendCancelOrdersHint}</p>
      </div>
    </AdminConfirmAction>
  );
}
