"use client";

import { useState } from "react";
import { useUpdateVendor } from "@/features/vendors";
import type { VendorDetail } from "@/shared/api/types";
import { adminVendorViewLabels } from "@/shared/constants/labels/adminVendorView";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";

const copy = adminVendorViewLabels.account;

export interface VendorEditForm {
  businessName: string;
  description: string;
  commissionRate: number | undefined;
  returnShippingFee: number | undefined;
  codEnabled: boolean;
}

function toForm(vendor: VendorDetail): VendorEditForm {
  return {
    businessName: vendor.businessName ?? "",
    description: vendor.description ?? "",
    commissionRate: vendor.commissionRate ?? undefined,
    returnShippingFee: vendor.returnShippingFee ?? undefined,
    codEnabled: vendor.codEnabled ?? true,
  };
}

/** The store's edit dialog: it starts from the stored values each time it opens. */
export function useVendorEditDetails(
  vendor: VendorDetail,
  onChanged: () => void,
) {
  const update = useUpdateVendor(vendor.id);
  const [form, setForm] = useState(() => toForm(vendor));
  const stored = toForm(vendor);
  const changed = (Object.keys(stored) as (keyof VendorEditForm)[]).some(
    (key) => form[key] !== stored[key],
  );

  return {
    form,
    patchForm: (patch: Partial<VendorEditForm>) =>
      setForm((current) => ({ ...current, ...patch })),
    reset: () => setForm(toForm(vendor)),
    disabledHint: !form.businessName.trim()
      ? copy.nameRequired
      : changed
        ? undefined
        : copy.nothingChanged,
    /** Rejects on failure, so the dialog stays open and says why. */
    save: async () => {
      await update.mutateAsync({
        businessName: form.businessName,
        description: form.description,
        // Blank means "follow the platform default", so it is sent as an explicit clear.
        commissionRate: form.commissionRate ?? null,
        returnShippingFee: form.returnShippingFee ?? null,
        codEnabled: form.codEnabled,
      });
      notifySuccess(copy.saved);
      onChanged();
    },
  };
}
