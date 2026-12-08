"use client";

import { Plus } from "lucide-react";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { useAddCustomerAddress } from "../../hooks/controls/useAddCustomerAddress.hook";
import { AdminFormAction } from "../shared/AdminFormAction.component";
import { CustomerAddressFields } from "./CustomerAddressFields.component";

const copy = adminCustomerControlsLabels.addresses;

/** Opens the standard form modal for a Super Admin to add a new customer delivery address. */
export function AddCustomerAddressAction({ userId }: { userId: string }) {
  const action = useAddCustomerAddress(userId);
  return (
    <AdminFormAction
      inline
      label={copy.add}
      icon={Plus}
      dialogTone="brand"
      tone="neutral"
      title={copy.addTitle}
      description={copy.addHint}
      requireReason
      reasonLabel={copy.reason}
      reasonLimits={ADMIN_REASON_LIMITS}
      confirmDisabledHint={action.ready ? undefined : action.disabledHint}
      onOpen={action.reset}
      onConfirm={action.submit}
    >
      <CustomerAddressFields
        idPrefix={`add-addr-${userId}`}
        values={action.values}
        errors={action.errors}
        requiredFields
        onChange={action.change}
      />
    </AdminFormAction>
  );
}
