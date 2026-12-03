import { useCallback, useMemo } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LABELS } from "@/shared/constants/labels";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useShippingList } from "./useShippingList.hook";
import {
  adminShippingApi,
  adminShippingKeys,
} from "../../api/shipping/shipping.api";
import {
  buildRtoQueueActions,
  buildRtoQueueColumns,
} from "../../utils/shipping/rtoQueueColumns";

/** Parcels returning to the seller, and confirming one is back. */
export function useRtoQueuePanel(enabled: boolean) {
  const queryClient = useQueryClient();
  const list = useShippingList({
    key: adminShippingKeys.rtoQueue,
    load: adminShippingApi.rtoShipments,
    enabled,
  });

  const markReceived = useMutation({
    mutationFn: (shipmentId: string) =>
      adminShippingApi.updateShipmentStatus(shipmentId, {
        status: "RTO_DELIVERED",
      }),
    onSuccess: () => notifySuccess(LABELS.shipmentStatusUpdated),
    onError: (error) =>
      notifyError(getApiErrorMessage(error, LABELS.shipmentStatusUpdateFailed)),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: adminShippingKeys.rtoQueue }),
  });

  const handleMarkReceived = useCallback(
    (shipmentId: string) => markReceived.mutate(shipmentId),
    [markReceived],
  );

  const pendingShipmentId = markReceived.isPending
    ? (markReceived.variables ?? null)
    : null;

  const columns = useMemo(() => buildRtoQueueColumns(), []);
  const renderActions = useMemo(
    () => buildRtoQueueActions(pendingShipmentId, handleMarkReceived),
    [pendingShipmentId, handleMarkReceived],
  );

  const pendingCount = list.query.data?.pendingCount ?? 0;

  return {
    list,
    columns,
    renderActions,
    pendingBadge:
      pendingCount > 0
        ? formatLabel(LABELS.rtoAwaitingReceiptBadge, { count: pendingCount })
        : null,
  };
}
