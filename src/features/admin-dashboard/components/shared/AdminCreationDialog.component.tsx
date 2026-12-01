"use client";
import type { ReactNode } from "react";
import { ShieldCheck, type LucideIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { StatusDialog } from "@/shared/components/dialogs/StatusDialog.component";
import { AdminCreationSubmitButton } from "./AdminCreationSubmitButton.component";
import { useAdminCreationConfirmation } from "../../hooks/shared/useAdminCreationConfirmation.hook";
import { DiscardChangesDialog } from "@/shared/components/dialogs/DiscardChangesDialog.component";
import { useAdminCreationDismiss } from "../../hooks/shared/useAdminCreationDismiss.hook";
import { adminCreationDialogStyles as styles } from "../../styles/shared/adminCreationDialog.styles";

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
  const dismiss = useAdminCreationDismiss(dirty, submitting, onCancel);
  return (
    <>
      <Dialog open={open} onOpenChange={dismiss.handleOpenChange}>
        <DialogContent
          className={styles.content}
          bodyClassName={styles.body}
          closeButtonPlacement="corner"
          hideCloseButton={submitting}
        >
          <DialogHeader className={styles.header}>
            <div className={styles.headingRow}>
              <div className={styles.emblem}>
                <Icon className={styles.icon} aria-hidden />
              </div>
              <div className={styles.headingCopy}>
                <p className={styles.eyebrow}>{eyebrow}</p>
                <DialogTitle className={styles.title}>{title}</DialogTitle>
                <DialogDescription className={styles.description}>
                  {description}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
          <form
            className={styles.form}
            onSubmit={confirmation.requestConfirmation}
            noValidate
            aria-label={title}
          >
            <div className={styles.fields}>
              <fieldset className={styles.fieldset} disabled={submitting}>
                {children}
              </fieldset>
            </div>
            <div className={styles.footer}>
              <p className={styles.footerNote}>
                <ShieldCheck className={styles.noteIcon} aria-hidden />
                <span>{footerNote}</span>
              </p>
              <div className={styles.actions}>
                <Button
                  type="button"
                  variant="outline"
                  className={styles.cancel}
                  disabled={submitting}
                  onClick={dismiss.requestClose}
                >
                  Cancel
                </Button>
                <AdminCreationSubmitButton
                  label={submitLabel}
                  submitting={submitting}
                  disabled={confirmation.disabled}
                  reason={confirmation.tooltip}
                />
              </div>
            </div>
          </form>
        </DialogContent>
      </Dialog>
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
      <DiscardChangesDialog
        open={dismiss.discardOpen}
        onOpenChange={dismiss.setDiscardOpen}
        onDiscard={dismiss.discard}
        onKeepEditing={dismiss.keepEditing}
      />
    </>
  );
}
