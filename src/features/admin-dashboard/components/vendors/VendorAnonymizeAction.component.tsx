"use client";

import { Eraser } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { adminVendorViewLabels } from "@/shared/constants/labels/adminVendorView";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { useVendorAnonymize } from "../../hooks/vendors/useVendorAnonymize.hook";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";

const copy = adminCustomerControlsLabels.account;
const storeCopy = adminVendorViewLabels.account;

interface VendorAnonymizeActionProps {
  vendorId: string;
  name: string;
  onChanged: () => void;
}

/** Erase who is behind a store (its logins, contact details, documents, pictures) while keeping orders, payouts and tax records. */
export function VendorAnonymizeAction({
  vendorId,
  name,
  onChanged,
}: VendorAnonymizeActionProps) {
  const action = useVendorAnonymize(vendorId, name, onChanged);
  return (
    <AdminConfirmAction
      inline
      label={copy.anonymize}
      icon={Eraser}
      dialogVariant="danger"
      tone="danger"
      title={formatLabel(storeCopy.anonymizeTitle, { name })}
      description={storeCopy.anonymizeBody}
      requireReason
      reasonLabel={copy.reason}
      reasonLimits={ADMIN_REASON_LIMITS}
      confirmDisabledHint={action.hint}
      onOpen={action.reset}
      onConfirm={action.confirm}
    >
      <FormFieldFrame
        label={storeCopy.confirmName}
        htmlFor={`anonymize-vendor-${vendorId}`}
        required
        counter={{ value: action.typed, max: 200 }}
      >
        <Input
          id={`anonymize-vendor-${vendorId}`}
          maxLength={200}
          value={action.typed}
          onChange={action.changeTyped}
          autoComplete="off"
        />
      </FormFieldFrame>
    </AdminConfirmAction>
  );
}
