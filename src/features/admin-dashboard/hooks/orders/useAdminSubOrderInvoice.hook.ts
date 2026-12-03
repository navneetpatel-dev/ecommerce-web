import { useMutation } from "@tanstack/react-query";
import { reportsEngineApi } from "@/features/reports";
import { LABELS } from "@/shared/constants/labels";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";

export function useAdminSubOrderInvoice(subOrderId: string) {
  const invoice = useMutation({
    mutationFn: () => reportsEngineApi.adminSubOrderInvoice(subOrderId),
    onError: (error) =>
      notifyError(getApiErrorMessage(error, LABELS.downloadFailed)),
  });
  return {
    downloadInvoice: () => invoice.mutate(),
    downloadingInvoice: invoice.isPending,
  };
}
