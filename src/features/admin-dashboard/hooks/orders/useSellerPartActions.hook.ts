"use client";

import { useState, type ChangeEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ordersKeys, subOrdersApi } from "@/features/orders";
import { LABELS } from "@/shared/constants/labels";
import { ORDER_STATUS } from "@/shared/constants/statuses";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";

/** The platform shipping or cancelling a part its suspended seller cannot. */
export function useSellerPartActions(
  orderId: string,
  subOrderId: string,
  onChanged?: () => void,
) {
  const [tracking, setTracking] = useState("");
  const queryClient = useQueryClient();
  const refresh = () => {
    void queryClient.invalidateQueries({
      queryKey: ordersKeys.detail(orderId),
    });
    onChanged?.();
  };
  const ship = useMutation({
    mutationFn: () =>
      subOrdersApi.updateStatus(subOrderId, {
        status: ORDER_STATUS.SHIPPED,
        trackingId: tracking.trim(),
      }),
    onSuccess: refresh,
  });

  /** Resolves into the confirmation, which shows a refusal. */
  const cancel = async () => {
    await subOrdersApi.updateStatus(subOrderId, {
      status: ORDER_STATUS.CANCELLED,
    });
    refresh();
  };

  return {
    tracking,
    onTrackingChange: (event: ChangeEvent<HTMLInputElement>) =>
      setTracking(event.target.value),
    ship: () => ship.mutate(),
    shipping: ship.isPending,
    cannotShip: !tracking.trim() || ship.isPending,
    error: ship.error
      ? getApiErrorMessage(ship.error, LABELS.couldNotUpdateOrderStatus)
      : null,
    cancel,
  };
}
