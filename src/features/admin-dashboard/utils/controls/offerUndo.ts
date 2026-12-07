import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";

const copy = adminControlsLabels.undo;

/** The reason recorded when an undo writes a reversal that needs one. */
export const UNDO_REASON = copy.reason;

/**
 * Says an action was done and offers to take it back. Undoing runs the opposite action; if the record changed
 * in the meantime the server refuses and the person is told, never silently overwritten.
 */
export function offerUndo(
  message: string,
  undo: () => Promise<unknown>,
  afterUndo?: () => void,
): void {
  const run = async () => {
    try {
      await undo();
      afterUndo?.();
    } catch (error) {
      notifyError(getApiErrorMessage(error, copy.failed));
    }
  };
  notifySuccess(message, { label: copy.label, onClick: () => void run() });
}
