"use client";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { StatusDialog } from "@/shared/components/dialogs/StatusDialog.component";
import { useAdminCreationConfirmation } from "../../hooks/shared/useAdminCreationConfirmation.hook";

interface Props {
  open: boolean;
  title: string;
  description: string;
  eyebrow: string;
  icon: LucideIcon;
  submitLabel: string;
  footerNote: string;
  submitting: boolean;
  dirty: boolean;
  onCancel: () => void;
  onSubmit: () => void | Promise<void>;
  disabledReason: string | null;
  confirmationTitle: string;
  confirmationDescription: string;
  children: ReactNode;
}

export function AdminCreationDialog({
  open,
  title,
  description,
  eyebrow,
  icon: Icon,
  submitLabel,
  footerNote,
  submitting,
  dirty,
  onCancel,
  onSubmit,
  disabledReason,
  confirmationTitle,
  confirmationDescription,
  children,
}: Props) {
  const confirmation = useAdminCreationConfirmation(
    disabledReason,
    submitting,
    onSubmit,
  );

  return (
    <>
      <AppDialog
        open={open}
        onOpenChange={(next) => {
          if (!next) onCancel();
        }}
        icon={Icon}
        eyebrow={eyebrow}
        title={title}
        description={description}
        size="xl"
        submitting={submitting}
        dirty={dirty}
        onSubmit={confirmation.requestConfirmation}
        submitLabel={submitLabel}
        submitDisabled={confirmation.disabled}
        disabledReason={confirmation.tooltip}
        footerNote={footerNote}
      >
        {children}
      </AppDialog>
      <StatusDialog
        open={confirmation.confirmationOpen}
        onOpenChange={confirmation.setConfirmationOpen}
        title={confirmationTitle}
        description={confirmationDescription}
        variant="info"
        icon={Icon}
        primaryAction={{
          label: submitLabel,
          onClick: confirmation.confirmCreation,
          disabled: confirmation.disabled,
        }}
        secondaryAction={{
          label: "Keep editing",
          onClick: confirmation.keepEditing,
        }}
      />
    </>
  );
}
