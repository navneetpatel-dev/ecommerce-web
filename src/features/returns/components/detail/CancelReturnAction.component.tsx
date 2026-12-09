"use client";

import { Undo2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { StatusDialog } from "@/shared/components/dialogs/StatusDialog.component";
import { FormError } from "@/shared/components/forms/FormError.component";
import { LABELS } from "@/shared/constants/labels";
import { cancelReturnActionStyles as styles } from "../../styles/detail/cancelReturnAction.styles";

interface CancelReturnActionProps {
  confirmOpen: boolean;
  isPending: boolean;
  error: string | null;
  onOpen: () => void;
  onClose: () => void;
  onConfirm: () => void;
}

export function MobileCancelReturnButton({
  onOpen,
}: Pick<CancelReturnActionProps, "onOpen">) {
  return (
    <Button
      type="button"
      variant="outline"
      className={styles.mobileButton}
      onClick={onOpen}
      aria-haspopup="dialog"
    >
      {LABELS.cancelReturn}
    </Button>
  );
}

export function CancelReturnAction({
  confirmOpen,
  isPending,
  error,
  onOpen,
  onClose,
  onConfirm,
}: CancelReturnActionProps) {
  const handleOpenChange = (open: boolean) => {
    if (!open) onClose();
  };

  return (
    <div className={styles.container}>
      <Button
        type="button"
        variant="outline"
        className={styles.desktopButton}
        onClick={onOpen}
        aria-haspopup="dialog"
      >
        {LABELS.cancelReturn}
      </Button>
      <FormError error={error} fallback={LABELS.couldNotCancelReturn} />
      <StatusDialog
        open={confirmOpen}
        onOpenChange={handleOpenChange}
        variant="danger"
        icon={Undo2}
        title={LABELS.cancelReturnTitle}
        description={LABELS.cancelReturnBody}
        secondaryAction={{ label: LABELS.keepReturn, onClick: onClose }}
        primaryAction={{
          label: LABELS.cancelReturn,
          loading: isPending,
          onClick: onConfirm,
        }}
      />
    </div>
  );
}
