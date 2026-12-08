"use client";

import { Ban } from "lucide-react";
import { CheckboxField } from "@/shared/components/forms/CheckboxField.component";
import { LABELS } from "@/shared/constants/labels";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { AdminEndDateField } from "../controls/AdminEndDateField.component";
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
      icon={Ban}
      dialogVariant="warning"
      tone="danger"
      title={LABELS.confirmSuspendVendorTitle}
      description={description}
      requireReason
      reasonHint={LABELS.enterSuspendReason}
      reasonLimits={ADMIN_REASON_LIMITS}
      onOpen={action.reset}
      onConfirm={action.suspend}
    >
      <AdminEndDateField
        id={`suspend-until-${vendorId}`}
        label={adminControlsLabels.suspend.untilLabel}
        hint={adminControlsLabels.suspend.untilHint}
        value={action.until}
        onChange={action.setUntil}
      />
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
