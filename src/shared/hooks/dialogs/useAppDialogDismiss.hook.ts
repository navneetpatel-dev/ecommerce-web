import { useState } from "react";
import { useUnsavedChanges } from "@/shared/hooks/forms/useUnsavedChanges.hook";

/**
 * Coordinates closing an AppDialog with an optional dirty-form confirmation guard.
 * Blocks dismissal while a submission is in flight.
 */
export function useAppDialogDismiss(
  dirty: boolean,
  submitting: boolean,
  onClose: () => void,
  onOpen?: () => void,
) {
  const [discardOpen, setDiscardOpen] = useState(false);
  useUnsavedChanges(dirty);

  const requestClose = () => {
    if (submitting) return;
    if (dirty) setDiscardOpen(true);
    else onClose();
  };

  const handleOpenChange = (open: boolean) => {
    if (open) {
      onOpen?.();
      return;
    }
    requestClose();
  };

  const keepEditing = () => setDiscardOpen(false);

  const discard = () => {
    setDiscardOpen(false);
    onClose();
  };

  return {
    discardOpen,
    setDiscardOpen,
    requestClose,
    handleOpenChange,
    keepEditing,
    discard,
  };
}
