"use client";

import { useState, type ChangeEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ordersKeys, subOrdersApi } from "@/features/orders";
import { LABELS } from "@/shared/constants/labels";
import { ORDER_STATUS } from "@/shared/constants/statuses";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";

/** Seller-part transitions use the same API and state validation as the seller workspace. */
export function useSellerPartActions(
  orderId: string,
  subOrderId: string,
  onChanged?: () => void,
  currentTracking = "",
) {
  const [tracking, setTracking] = useState(currentTracking);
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

  const confirm = async () => {
    await subOrdersApi.updateStatus(subOrderId, {
      status: ORDER_STATUS.CONFIRMED,
    });
    refresh();
  };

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
    confirm,
    cancel,
  };
}
