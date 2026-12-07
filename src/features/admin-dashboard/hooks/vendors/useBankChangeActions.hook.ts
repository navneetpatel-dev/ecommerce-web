"use client";

import { useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { vendorBankApi } from "../../api/controls/vendorControls.api";
import { vendorControlKeys } from "../../api/controls/vendorControls.queries";

const copy = adminCustomerControlsLabels.bank;

/** Approving or rejecting a store's request to move its payouts to a new bank account. */
export function useBankChangeActions(vendorId: string, requestId: string) {
  const qc = useQueryClient();
  const refresh = () => {
    void qc.invalidateQueries({ queryKey: vendorControlKeys.bank(vendorId) });
    void qc.invalidateQueries({
      queryKey: ["admin", "activity", "vendor", vendorId],
    });
  };
  return {
    approve: async (note?: string) => {
      await vendorBankApi.approve(vendorId, requestId, note);
      notifySuccess(copy.approved);
      refresh();
    },
    reject: async (note = "") => {
      await vendorBankApi.reject(vendorId, requestId, note);
      notifySuccess(copy.rejected);
      refresh();
    },
  };
}
