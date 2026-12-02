"use client";
import { Gift, Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { LABELS } from "@/shared/constants/labels";
import { useIssueGiftCardDialog } from "../../hooks/gift-cards/useIssueGiftCardDialog.hook";
import { IssueGiftCardFields } from "./IssueGiftCardFields.component";
import { issueGiftCardDialogStyles as styles } from "../../styles/gift-cards/issueGiftCardDialog.styles";

interface IssueGiftCardDialogProps {
  onSuccess?: () => void;
}

export function IssueGiftCardDialog({ onSuccess }: IssueGiftCardDialogProps) {
  const vm = useIssueGiftCardDialog(onSuccess);
  const { open, handleOpenChange, handleSubmit, isBusy, canSubmit } = vm;
  return (
    <AppDialog
      open={open}
      onOpenChange={handleOpenChange}
      trigger={
        <Button size="sm" className={styles.trigger}>
          <Plus className={styles.triggerIcon} aria-hidden />
          <span>{LABELS.issueGiftCard}</span>
        </Button>
      }
      icon={Gift}
      eyebrow="Gift cards"
      title={LABELS.issueGiftCardTitle}
      description="Issue an active complimentary gift card directly without payment."
      size="md"
      submitting={isBusy}
      onSubmit={handleSubmit}
      submitLabel={LABELS.issueGiftCard}
      submitDisabled={!canSubmit}
      disabledReason={
        !canSubmit ? "Enter a valid amount and recipient details." : null
      }
    >
      <AppDialogSection
        title="Gift card details"
        hint="Specify value, recipient, and optional message."
        icon={Gift}
      >
        <IssueGiftCardFields vm={vm} />
      </AppDialogSection>
    </AppDialog>
  );
}
