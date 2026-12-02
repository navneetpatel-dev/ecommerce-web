"use client";

import { PencilLine } from "lucide-react";
import type { Review } from "@/shared/api/types";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { LABELS } from "@/shared/constants/labels";
import { EditReviewFormContainer } from "../../containers/review-edit/EditReviewFormContainer.container";

interface EditReviewDialogProps {
  review: Review | null;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
  onDelete: () => void;
  /** Where the review is shown on its product page (the review row has no product). */
  productName?: string;
}

export function EditReviewDialog({
  review,
  onOpenChange,
  onSaved,
  onDelete,
  productName,
}: EditReviewDialogProps) {
  return (
    <AppDialog
      open={Boolean(review)}
      onOpenChange={onOpenChange}
      icon={PencilLine}
      eyebrow="Product review"
      title={LABELS.editReviewTitle}
      description={LABELS.editRemoderationHint}
      size="lg"
      hideFooter
    >
      {review ? (
        <EditReviewFormContainer
          review={review}
          productName={review.product?.name ?? productName ?? ""}
          onSaved={onSaved}
          onDelete={onDelete}
        />
      ) : null}
    </AppDialog>
  );
}
