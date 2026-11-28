"use client";

import { useEffect, useState } from "react";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import {
  notificationsApi,
  type BulkResendPreview,
  type NotificationLogFilters,
} from "../../api/notifications/notifications.api";

/** What a bulk retry would requeue, re-read each time the dialog opens or its choice changes. */
export function useBulkResendPreview(
  open: boolean,
  { referenceId, type, errorCategory }: NotificationLogFilters,
  includeStuckPending: boolean,
) {
  const requestKey = JSON.stringify([
    referenceId,
    type,
    errorCategory,
    includeStuckPending,
  ]);
  const [result, setResult] = useState<{
    key: string;
    preview: BulkResendPreview | null;
    error: string | null;
  } | null>(null);
  // Closing forgets the answer, so the next opening asks again.
  if (!open && result) setResult(null);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    notificationsApi
      .previewBulkResend({
        referenceId,
        type,
        errorCategory,
        includeStuckPending,
      })
      .then((preview) => {
        if (!cancelled) {
          setResult({ key: requestKey, preview, error: null });
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const error = getApiErrorMessage(
          err,
          "Unable to preview affected emails.",
        );
        setResult((last) => ({
          key: requestKey,
          preview: last?.preview ?? null,
          error,
        }));
      });
    return () => {
      cancelled = true;
    };
  }, [open, requestKey, referenceId, type, errorCategory, includeStuckPending]);

  const current = result?.key === requestKey ? result : null;
  return {
    preview: result?.preview ?? null,
    loading: open && !current,
    error: current?.error ?? null,
  };
}
