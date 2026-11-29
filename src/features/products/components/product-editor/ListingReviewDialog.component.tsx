"use client";

import { Send } from "lucide-react";
import { StatusDialog } from "@/shared/components/dialogs/StatusDialog.component";
import { LABELS } from "@/shared/constants/labels";
import type { ReviewConfirm } from "../../hooks/product-editor/useListingReview.hook";
import { useListingReviewDialog } from "../../hooks/product-editor/useListingReviewDialog.hook";

export function ListingReviewDialog({ confirm }: { confirm: ReviewConfirm }) {
  const { handleOpenChange } = useListingReviewDialog(confirm);

  return (
    <StatusDialog
      open={confirm.open}
      onOpenChange={handleOpenChange}
      variant="warning"
      icon={Send}
      title={LABELS.listingReviewConfirmTitle}
      description={LABELS.listingReviewConfirmBody}
      secondaryAction={{ label: LABELS.keepEditing, onClick: confirm.cancel }}
      primaryAction={{
        label: LABELS.listingReviewSend,
        onClick: confirm.proceed,
      }}
    />
  );
}
