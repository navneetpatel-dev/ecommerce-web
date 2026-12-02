"use client";
import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { DiscardChangesDialog } from "@/shared/components/dialogs/DiscardChangesDialog.component";
import { useAppDialogDismiss } from "@/shared/hooks/dialogs/useAppDialogDismiss.hook";
import { appDialogStyles as styles } from "@/shared/styles/dialogs/appDialog.styles";
import { cn } from "@/shared/utils/dom/cn";
import { AppDialogSubmitButton } from "./AppDialogSubmitButton.component";
import type { AppDialogProps } from "./appDialog.types";

export type { AppDialogProps };

/**
 * Unified generic modal shell matching the User & Vendor creation modal design:
 * gradient emblem header, scrollable paper body, sticky footer, and dirty-state guard.
 */
export function AppDialog({
  open,
  onOpenChange,
  trigger,
  icon: Icon,
  eyebrow,
  title,
  description,
  headerExtra,
  size = "xl",
  tone = "brand",
  submitting = false,
  dirty = false,
  onSubmit,
  formId,
  submitLabel = "Save",
  cancelLabel = "Cancel",
  submitDisabled = false,
  disabledReason = null,
  submitVariant = "default",
  showSubmitArrow = true,
  footerNote,
  footer,
  hideFooter = false,
  hideCloseButton,
  titleRef,
  onOpenAutoFocus,
  contentClassName,
  bodyClassName,
  children,
}: AppDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = open !== undefined;
  const resolvedOpen = isControlled ? open : internalOpen;
  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const dismiss = useAppDialogDismiss(
    dirty,
    submitting,
    () => setOpen(false),
    () => setOpen(true),
  );

  const footerNode = hideFooter ? null : (
    <div className={styles.footer}>
      {footerNote ? (
        <p className={styles.footerNote}>
          <ShieldCheck className={styles.noteIcon} aria-hidden />
          <span>{footerNote}</span>
        </p>
      ) : null}
      {footer ?? (
        <div className={styles.actions}>
          <Button
            type="button"
            variant="outline"
            className={styles.cancel}
            disabled={submitting}
            onClick={dismiss.requestClose}
          >
            {cancelLabel}
          </Button>
          <AppDialogSubmitButton
            label={submitLabel}
            submitting={submitting}
            disabled={submitDisabled}
            reason={disabledReason}
            formId={formId}
            variant={submitVariant}
            showArrow={showSubmitArrow}
          />
        </div>
      )}
    </div>
  );

  return (
    <>
      <Dialog open={resolvedOpen} onOpenChange={dismiss.handleOpenChange}>
        {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}
        <DialogContent
          className={cn(styles.content, styles.size[size], contentClassName)}
          bodyClassName={styles.body}
          closeButtonPlacement="corner"
          hideCloseButton={hideCloseButton ?? submitting}
          onOpenAutoFocus={onOpenAutoFocus}
          {...(!description ? { "aria-describedby": undefined } : {})}
        >
          <DialogHeader className={cn(styles.header, styles.toneHeader[tone])}>
            <div className={styles.headingRow}>
              <div className={cn(styles.emblem, styles.toneEmblem[tone])}>
                <Icon className={styles.icon} aria-hidden />
              </div>
              <div className={styles.headingCopy}>
                {eyebrow ? (
                  <p className={cn(styles.eyebrow, styles.toneEyebrow[tone])}>
                    {eyebrow}
                  </p>
                ) : null}
                <DialogTitle
                  ref={titleRef}
                  tabIndex={titleRef ? -1 : undefined}
                  className={styles.title}
                >
                  {title}
                </DialogTitle>
                {description ? (
                  <DialogDescription className={styles.description}>
                    {description}
                  </DialogDescription>
                ) : null}
              </div>
            </div>
            {headerExtra ? (
              <div className={styles.headerExtra}>{headerExtra}</div>
            ) : null}
          </DialogHeader>

          {onSubmit ? (
            <form
              className={styles.form}
              onSubmit={onSubmit}
              noValidate
              aria-label={title}
            >
              <div className={cn(styles.fields, bodyClassName)}>
                <fieldset className={styles.fieldset} disabled={submitting}>
                  {children}
                </fieldset>
              </div>
              {footerNode}
            </form>
          ) : (
            <>
              <div className={cn(styles.fieldsPlain, bodyClassName)}>
                {children}
              </div>
              {footerNode}
            </>
          )}
        </DialogContent>
      </Dialog>

      <DiscardChangesDialog
        open={dismiss.discardOpen}
        onOpenChange={dismiss.setDiscardOpen}
        onDiscard={dismiss.discard}
        onKeepEditing={dismiss.keepEditing}
      />
    </>
  );
}
