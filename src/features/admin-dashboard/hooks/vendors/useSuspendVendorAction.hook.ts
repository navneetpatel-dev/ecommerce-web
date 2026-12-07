"use client";

import { useState } from "react";
import { vendorStatusApi } from "../../api/controls/vendorControls.api";

/** Suspending one vendor: the choice to cancel their open orders at once, and an optional end date. */
export function useSuspendVendorAction(vendorId: string, onDone: () => void) {
  const [cancelOrders, setCancelOrders] = useState(false);
  const [until, setUntil] = useState("");

  const reset = () => {
    setCancelOrders(false);
    setUntil("");
  };
  const suspend = async (reason?: string) => {
    await vendorStatusApi.suspend(vendorId, {
      reason: reason ?? "",
      ...(cancelOrders ? { cancelActiveOrders: true } : {}),
      ...(until ? { suspendedUntil: new Date(until).toISOString() } : {}),
    });
    onDone();
  };

  return { cancelOrders, setCancelOrders, until, setUntil, reset, suspend };
}
