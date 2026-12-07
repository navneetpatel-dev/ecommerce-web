"use client";

import { useState, type ChangeEvent } from "react";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { vendorDocumentApi } from "../../api/controls/vendorControls.api";

const copy = adminCustomerControlsLabels.expiry;

/** Setting or clearing the day a KYC document lapses. */
export function useDocumentExpiry(
  vendorId: string,
  documentId: string,
  current: string | null | undefined,
  onChanged: () => void,
) {
  const [date, setDate] = useState(current ?? "");
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(date);
  return {
    date,
    valid,
    changeDate: (event: ChangeEvent<HTMLInputElement>) =>
      setDate(event.target.value),
    reset: () => setDate(current ?? ""),
    save: async () => {
      await vendorDocumentApi.setExpiry(vendorId, documentId, date);
      notifySuccess(copy.saved);
      onChanged();
    },
    clear: async () => {
      await vendorDocumentApi.setExpiry(vendorId, documentId, null);
      notifySuccess(copy.saved);
      onChanged();
    },
  };
}
