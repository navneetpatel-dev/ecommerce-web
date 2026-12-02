"use client";

import { useEffect, useState } from "react";
import {
  shippingApi,
  type TrackingLookupResult,
} from "../../api/tracking/shipping.api";
import type { RedeliveryChoice } from "@/shared/utils/orders/redeliveryOptions";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";

/** How often a still-moving shipment is re-checked while the page is open. */
const TRACKING_REFRESH_INTERVAL_MS = 60_000;

/**
 * Stop polling once the shipment reaches a settled state. A failed delivery may
 * be rescheduled, and a parcel returning to the seller can still arrive there.
 */
const SETTLED_STATUSES = new Set(["DELIVERED", "RTO_DELIVERED", "CANCELLED"]);

export function useTrackingLookup() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [result, setResult] = useState<TrackingLookupResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRescheduling, setIsRescheduling] = useState(false);

  const lookup = async () => {
    setError(null);
    try {
      const data = await shippingApi.tracking(trackingNumber);
      setResult(data);
    } catch (lookupError) {
      setResult(null);
      setError(
        getApiErrorMessage(lookupError, "Could not find that tracking number."),
      );
    }
  };

  const reschedule = async (choice: RedeliveryChoice) => {
    const activeNumber = result?.trackingNumber;
    if (!activeNumber) return;
    setIsRescheduling(true);
    setError(null);
    try {
      const data = await shippingApi.reschedule(activeNumber, choice);
      setResult((current) =>
        current?.trackingNumber === activeNumber ? data : current,
      );
    } catch (rescheduleError) {
      setError(
        getApiErrorMessage(rescheduleError, "Could not reschedule delivery."),
      );
    } finally {
      setIsRescheduling(false);
    }
  };

  /**
   * A customer watching an out-for-delivery parcel should not have to re-submit
   * the number to see the next scan, so the lookup refreshes itself until the
   * shipment settles. Refresh failures are swallowed: a dropped request must not
   * replace a good status with an error banner.
   */
  useEffect(() => {
    if (!result?.trackingNumber || SETTLED_STATUSES.has(result.status)) return;
    const activeNumber = result.trackingNumber;

    const refresh = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const updated = await shippingApi.tracking(activeNumber);
        setResult((current) => (current === result ? updated : current));
      } catch {
        // Transient (offline, 5xx): keep the last known status on screen.
      }
    };

    const timer = window.setInterval(
      () => void refresh(),
      TRACKING_REFRESH_INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [result]);

  return {
    trackingNumber,
    setTrackingNumber,
    result,
    error,
    lookup,
    reschedule,
    isRescheduling,
  };
}
