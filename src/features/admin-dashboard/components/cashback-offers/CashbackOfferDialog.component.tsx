"use client";

import { BadgePercent, Pencil, Plus } from "lucide-react";
import type { CashbackOffer } from "@/features/cashback";
import { FormError } from "@/shared/components/forms";
import { Button } from "@/shared/components/ui/button";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { LABELS } from "@/shared/constants/labels";
import { useCashbackOfferDialog } from "../../hooks/cashback-offers/useCashbackOfferDialog.hook";
import { CashbackOfferFormFields } from "./CashbackOfferFormFields.component";

interface CashbackOfferDialogProps {
  /** Omit to create a new offer. */
  offer?: CashbackOffer | null;
}

/** "New offer" button, or a row's "Edit", opening the offer form. */
export function CashbackOfferDialog({
  offer = null,
}: CashbackOfferDialogProps) {
  const dialog = useCashbackOfferDialog(offer);

  return (
    <AppDialog
      open={dialog.open}
      onOpenChange={dialog.setOpen}
      trigger={
        offer ? (
          <RowActionButton
            kind="edit"
            icon={Pencil}
            label={LABELS.cashbackOfferEdit}
            onClick={dialog.handleOpen}
          />
        ) : (
          <Button type="button" onClick={dialog.handleOpen}>
            <Plus aria-hidden />
            <span>{LABELS.cashbackOfferNew}</span>
          </Button>
        )
      }
      icon={BadgePercent}
      eyebrow="Promotions"
      title={dialog.title}
      description="Configure cashback percentage, eligibility caps, and active window."
      size="lg"
      submitting={dialog.isPending}
      onSubmit={dialog.onSubmit}
      submitLabel={LABELS.cashbackOfferSave}
      submitDisabled={dialog.isPending}
    >
      <AppDialogSection
        title="Offer details"
        hint="Set reward rates, limits, and validity dates."
        icon={BadgePercent}
      >
        <CashbackOfferFormFields form={dialog.form} />
        <FormError
          error={dialog.formLevelError}
          fallback={LABELS.genericActionFailed}
        />
      </AppDialogSection>
    </AppDialog>
  );
}
