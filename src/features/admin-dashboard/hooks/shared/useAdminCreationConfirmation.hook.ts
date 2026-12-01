import { useRef, useState, type FormEvent } from "react";

export function useAdminCreationConfirmation(
  disabledReason: string | null,
  submitting: boolean,
  onSubmit: () => void | Promise<void>,
) {
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const inFlight = useRef(false);
  const disabled = submitting || Boolean(disabledReason);
  const tooltip = submitting
    ? "Creation is in progress. Please wait."
    : disabledReason;
  const requestConfirmation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!disabled && !inFlight.current) setConfirmationOpen(true);
  };
  const keepEditing = () => setConfirmationOpen(false);
  const confirmCreation = async () => {
    if (disabled || inFlight.current) return;
    inFlight.current = true;
    setConfirmationOpen(false);
    try {
      await onSubmit();
    } finally {
      inFlight.current = false;
    }
  };
  return {
    confirmationOpen,
    setConfirmationOpen,
    requestConfirmation,
    keepEditing,
    confirmCreation,
    disabled,
    tooltip,
  };
}
