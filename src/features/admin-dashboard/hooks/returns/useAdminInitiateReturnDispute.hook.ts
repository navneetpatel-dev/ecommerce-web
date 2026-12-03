import { useRef, useState } from "react";
import { returnsApi } from "@/features/returns";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";

export function useAdminInitiateReturnDispute(id: string, reload: () => void) {
  const [open, setOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const submitting = useRef(false);

  const submit = async (data: Parameters<typeof returnsApi.dispute>[1]) => {
    if (submitting.current) return;
    submitting.current = true;
    setIsPending(true);
    try {
      await returnsApi.dispute(id, data);
      setOpen(false);
      reload();
    } catch (error) {
      notifyError(
        getApiErrorMessage(error, "Could not submit the return dispute."),
      );
    } finally {
      submitting.current = false;
      setIsPending(false);
    }
  };

  return { open, setOpen, openDialog: () => setOpen(true), submit, isPending };
}
