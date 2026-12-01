"use client";
import { Gift, Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { LABELS } from "@/shared/constants/labels";
import { useIssueGiftCardDialog } from "../../hooks/gift-cards/useIssueGiftCardDialog.hook";
import { IssueGiftCardFields } from "./IssueGiftCardFields.component";
import { issueGiftCardDialogStyles as styles } from "../../styles/gift-cards/issueGiftCardDialog.styles";
interface IssueGiftCardDialogProps {
  onSuccess?: () => void;
}
export function IssueGiftCardDialog({ onSuccess }: IssueGiftCardDialogProps) {
  const vm = useIssueGiftCardDialog(onSuccess);
  const {
    open,
    handleOpenChange,
    handleSubmit,
    handleCancel,
    isBusy,
    canSubmit,
  } = vm;
  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" className={styles.trigger}>
          <Plus className={styles.triggerIcon} aria-hidden />
          <span>{LABELS.issueGiftCard}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className={styles.dialog}>
        <form onSubmit={handleSubmit} noValidate>
          <DialogHeader>
            <DialogTitle className={styles.title}>
              <Gift className={styles.titleIcon} aria-hidden />
              <span>{LABELS.issueGiftCardTitle}</span>
            </DialogTitle>
            <DialogDescription>
              Issue an active complimentary gift card directly without payment.
            </DialogDescription>
          </DialogHeader>

          <IssueGiftCardFields vm={vm} />

          <DialogFooter className={styles.footer}>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCancel}
            >
              {LABELS.cancel}
            </Button>
            <Button
              type="submit"
              size="sm"
              loading={isBusy}
              disabled={!canSubmit}
            >
              {LABELS.issueGiftCard}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
