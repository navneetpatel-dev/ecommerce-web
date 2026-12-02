"use client";

import { SHIPMENT_STATUS } from "@/shared/constants/statuses";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import type { TrackingLookupResult } from "../../api/tracking/shipping.api";
import { formatCodAmountLabel } from "../../utils/tracking/codLabel";

export function useTrackingResult(result: TrackingLookupResult) {
  const userId = useAuthStore((state) => state.currentUser?.id);
  const canReschedule =
    result.status === SHIPMENT_STATUS.FAILED &&
    userId != null &&
    userId === result.subOrder?.order?.userId;
  const codLabel = formatCodAmountLabel(result);

  return { canReschedule, codLabel };
}
