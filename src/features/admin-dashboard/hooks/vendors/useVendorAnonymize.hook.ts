"use client";

import { useState, type ChangeEvent } from "react";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminAccountApi } from "../../api/controls/adminControls.api";

const copy = adminCustomerControlsLabels.account;

/** Anonymizing a store needs its name typed back exactly; the server checks it again. */
export function useVendorAnonymize(
  vendorId: string,
  name: string,
  onChanged: () => void,
) {
  const [typed, setTyped] = useState("");
  const matches = typed.trim().toLowerCase() === name.toLowerCase();
  return {
    typed,
    changeTyped: (event: ChangeEvent<HTMLInputElement>) =>
      setTyped(event.target.value),
    reset: () => setTyped(""),
    hint: matches ? undefined : formatLabel(copy.confirmHint, { email: name }),
    confirm: async (reason = "") => {
      await adminAccountApi.anonymizeVendor(vendorId, typed.trim(), reason);
      notifySuccess(copy.anonymized);
      onChanged();
    },
  };
}
