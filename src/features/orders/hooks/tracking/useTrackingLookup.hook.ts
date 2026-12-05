"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  shippingApi,
  type TrackingLookupResult,
} from "../../api/tracking/shipping.api";
import type { RedeliveryChoice } from "@/shared/utils/orders/redeliveryOptions";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { PATHS } from "@/shared/constants/paths/paths";

/** How often a still-moving shipment is re-checked while the page is open. */
const TRACKING_REFRESH_INTERVAL_MS = 60_000;

/**
 * Stop polling once the shipment reaches a settled state. A failed delivery may
 * be rescheduled, and a parcel returning to the seller can still arrive there.
 */
const SETTLED_STATUSES = new Set(["DELIVERED", "RTO_DELIVERED", "CANCELLED"]);

export function useTrackingLookup() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("tracking")?.trim() ?? "";

  const [trackingNumber, setTrackingNumberState] = useState(initialQuery);
  const trackingNumberRef = useRef(initialQuery);
  const setTrackingNumber = useCallback((value: string) => {
    trackingNumberRef.current = value;
    setTrackingNumberState(value);
  }, []);
  const [result, setResult] = useState<TrackingLookupResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRescheduling, setIsRescheduling] = useState(false);
  const autoLookedUpRef = useRef<string | null>(null);

  const performLookup = useCallback(
    async (rawNumber: string, syncUrl = true) => {
      const trimmed = rawNumber.trim();
      if (!trimmed) return;
      setIsLoading(true);
      setError(null);
      if (syncUrl) {
        router.replace(
          `${PATHS.orderTracking}?tracking=${encodeURIComponent(trimmed)}`,
          { scroll: false },
        );
      }
      try {
        const data = await shippingApi.tracking(trimmed);
        setResult(data);
      } catch (lookupError) {
        setResult(null);
        setError(
          getApiErrorMessage(
            lookupError,
            "Could not find that tracking number.",
          ),
        );
      } finally {
        setIsLoading(false);
      }
    },
    [router],
  );

  const lookup = useCallback(async () => {
    await performLookup(trackingNumberRef.current, true);
  }, [performLookup]);

  const clear = useCallback(() => {
    autoLookedUpRef.current = null;
    trackingNumberRef.current = "";
    setTrackingNumberState("");
    setResult(null);
    setError(null);
    router.replace(PATHS.orderTracking, { scroll: false });
  }, [router]);

  useEffect(() => {
    if (!initialQuery) {
      autoLookedUpRef.current = null;
      return;
    }
    if (autoLookedUpRef.current === initialQuery) return;
    autoLookedUpRef.current = initialQuery;
    setTrackingNumber(initialQuery);
    void performLookup(initialQuery, false);
  }, [initialQuery, performLookup, setTrackingNumber]);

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
    isLoading,
    lookup,
    clear,
    reschedule,
    isRescheduling,
  };
}
