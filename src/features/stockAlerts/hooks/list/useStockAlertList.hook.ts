"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LABELS } from "@/shared/constants/labels";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import {
  stockAlertsApi,
  type WaitingStockAlert,
} from "../../api/notify-me/stockAlerts.api";

const KEY = ["stock-alerts", "mine"] as const;

/** The signed-in shopper's alerts still waiting, and stopping one (with undo). */
export function useStockAlertList() {
  const signedIn = useAuthStore((state) => Boolean(state.accessToken));
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: KEY,
    queryFn: () => stockAlertsApi.mine(),
    enabled: signedIn,
  });
  const refresh = () => queryClient.invalidateQueries({ queryKey: KEY });
  const report = (error: unknown) =>
    notifyError(getApiErrorMessage(error, LABELS.genericActionFailed));

  const restore = useMutation({
    mutationFn: (variantId: string) => stockAlertsApi.subscribe(variantId),
    onSuccess: refresh,
    onError: report,
  });
  const stop = useMutation({
    mutationFn: (alert: WaitingStockAlert) =>
      stockAlertsApi.unsubscribe(alert.id),
    onSuccess: (_result, alert) => {
      void refresh();
      notifySuccess(LABELS.stockAlertStopped, {
        label: LABELS.undo,
        onClick: () => restore.mutate(alert.variantId),
      });
    },
    onError: report,
  });

  return {
    alerts: query.data ?? [],
    loading: query.isLoading,
    failed: query.isError,
    stop: (alert: WaitingStockAlert) => stop.mutate(alert),
    stopping: stop.isPending,
  };
}
