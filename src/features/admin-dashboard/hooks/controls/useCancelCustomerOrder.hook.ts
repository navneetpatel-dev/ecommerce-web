"use client";

import { useQueryClient } from "@tanstack/react-query";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { customerOrderApi } from "../../api/controls/customerControls.api";

/** Cancelling one of the customer's orders that has not shipped, with the reason on record. */
export function useCancelCustomerOrder(customerId: string, orderId: string) {
  const qc = useQueryClient();
  return {
    cancel: async (reason = "") => {
      await customerOrderApi.cancel(customerId, orderId, reason);
      notifySuccess(adminCustomerControlsLabels.orders.cancelled);
      void qc.invalidateQueries({
        queryKey: ["admin", "customer-orders", customerId],
      });
      void qc.invalidateQueries({
        queryKey: ["admin", "activity", "user", customerId],
      });
    },
  };
}
