import { useState } from "react";
import { useUnsavedChanges } from "@/shared/hooks/forms/useUnsavedChanges.hook";

export function useAdminCreationDismiss(
  dirty: boolean,
  submitting: boolean,
  onCancel: () => void,
) {
  const [discardOpen, setDiscardOpen] = useState(false);
  useUnsavedChanges(dirty);
  const requestClose = () => {
    if (submitting) return;
    if (dirty) setDiscardOpen(true);
    else onCancel();
  };
  const handleOpenChange = (open: boolean) => {
    if (!open) requestClose();
  };
  const keepEditing = () => setDiscardOpen(false);
  const discard = () => {
    setDiscardOpen(false);
    onCancel();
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
