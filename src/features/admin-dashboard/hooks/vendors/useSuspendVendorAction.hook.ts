"use client";

import { useState } from "react";
import { adminApi } from "../../api/analytics/admin.api";

/** Suspending one vendor, with the choice to cancel their open orders at once. */
export function useSuspendVendorAction(vendorId: string, onDone: () => void) {
  const [cancelOrders, setCancelOrders] = useState(false);

  const reset = () => setCancelOrders(false);
  const suspend = async (reason?: string) => {
    await adminApi.suspendVendor(vendorId, reason ?? "", cancelOrders);
    onDone();
  };

  return { cancelOrders, setCancelOrders, reset, suspend };
}
