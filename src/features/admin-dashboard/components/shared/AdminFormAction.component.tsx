"use client";

import { useContext, type FormEvent, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { RowActionsContext } from "@/shared/components/DataTable/RowActions/rowActionsContext";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { FormError } from "@/shared/components/forms";
import type {
  AppDialogSize,
  AppDialogTone,
} from "@/shared/styles/dialogs/appDialog.styles";
import { LABELS } from "@/shared/constants/labels";
import type { AdminActionTone } from "../../utils/shared/adminActionTone";
import { toneIcon } from "../../utils/shared/adminConfirmActionIcon";
import { useAdminConfirmAction } from "../../hooks/shared/useAdminConfirmAction.hook";
import { ConfirmReasonField } from "./AdminConfirmAction/ConfirmReasonField.component";
import { adminConfirmActionStyles as styles } from "../../styles/shared/adminConfirmAction.styles";

type ButtonVariant =
  "default" | "outline" | "ghost" | "secondary" | "destructive";

interface AdminFormActionProps {
  label: string;
  title: string;
  description?: string;
  dialogTone?: AppDialogTone;
  size?: AppDialogSize;
  /** Visual tone for the trigger button. */
  tone?: AdminActionTone;
  triggerVariant?: ButtonVariant;
  confirmLabel?: string;
  confirmDisabledHint?: string;
  triggerClassName?: string;
  requireReason?: boolean;
  reasonLabel?: string;
  reasonHint?: string;
  /** Minimum and maximum length of the reason, when the API sets them. */
  reasonLimits?: { min: number; max: number };
  onConfirm: (reason?: string) => void | Promise<unknown>;
  disabled?: boolean;
  disabledHint?: string;
  icon?: LucideIcon;
  inline?: boolean;
  onOpen?: () => void;
  children: ReactNode;
}

/** Standard AppDialog form modal triggered by an admin action button. */
export function AdminFormAction({
  label,
  title,
  description,
  dialogTone = "brand",
  size = "md",
  tone = "neutral",
  triggerVariant = "outline",
  confirmLabel,
  confirmDisabledHint,
  triggerClassName,
  requireReason = false,
  reasonLabel = LABELS.reasonRequired,
  reasonHint = LABELS.reasonRequiredHint,
  reasonLimits,
  onConfirm,
  disabled = false,
  disabledHint,
  icon,
  inline = false,
  onOpen,
  children,
}: AdminFormActionProps) {
  const {
    open,
    loading,
    reason,
    actionError,
    resolvedTone,
    reasonMissing,
    reasonFieldHint,
    primaryDisabledHint,
    openTriggerDialog,
    onDialogOpenChange,
    onReasonChange,
    run,
  } = useAdminConfirmAction({
    dialogVariant: dialogTone === "brand" ? "info" : dialogTone,
    tone,
    requireReason,
    reasonHint,
    reasonLimits,
    confirmDisabledHint,
    onOpen,
    onConfirm,
  });

  const inRowMenu = Boolean(useContext(RowActionsContext));
  const triggerButtonClassName = styles.triggerButton(
    resolvedTone,
    inline || !inRowMenu,
    triggerClassName,
  );
  const confirmButtonLabel = confirmLabel ?? label;
  const actionIcon = icon ?? toneIcon(resolvedTone);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void run();
  };

  return (
    <>
      <RowActionButton
        label={label}
        icon={actionIcon}
        kind={resolvedTone === "danger" ? "danger" : "default"}
        variant={triggerVariant}
        className={triggerButtonClassName}
        disabled={disabled || loading}
        disabledHint={disabled ? disabledHint : undefined}
        onClick={openTriggerDialog}
      />

      <AppDialog
        open={open}
        onOpenChange={onDialogOpenChange}
        icon={actionIcon}
        tone={dialogTone}
        size={size}
        title={title}
        description={description}
        submitting={loading}
        submitLabel={confirmButtonLabel}
        submitDisabled={reasonMissing || Boolean(confirmDisabledHint)}
        disabledReason={primaryDisabledHint ?? null}
        submitVariant={dialogTone === "danger" ? "destructive" : "default"}
        showSubmitArrow={false}
        onSubmit={handleSubmit}
      >
        {children}
        {requireReason ? (
          <ConfirmReasonField
            label={reasonLabel}
            hint={reasonFieldHint}
            value={reason}
            maxLength={reasonLimits?.max}
            onChange={onReasonChange}
          />
        ) : null}
        <FormError error={actionError} fallback={LABELS.couldNotLoadData} />
      </AppDialog>
    </>
  );
}
