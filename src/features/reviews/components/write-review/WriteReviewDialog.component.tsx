"use client";

import { Star } from "lucide-react";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { LABELS } from "@/shared/constants/labels";
import { ReviewFormContainer } from "../../containers/review-form/ReviewFormContainer.container";

export interface WriteReviewTarget {
  orderItemId: string;
  productId: string;
  productName: string;
}

interface WriteReviewDialogProps {
  target: WriteReviewTarget | null;
  onOpenChange: (open: boolean) => void;
  onSubmitted: () => void;
}

/**
 * The review form in a dialog, opened from a delivered order line or the PDP.
 * The form mounts only while open, so each opening starts clean.
 */
export function WriteReviewDialog({
  target,
  onOpenChange,
  onSubmitted,
}: WriteReviewDialogProps) {
  return (
    <AppDialog
      open={Boolean(target)}
      onOpenChange={onOpenChange}
      icon={Star}
      eyebrow="Product review"
      title={LABELS.writeAReview}
      description={LABELS.writeReviewPrompt}
      size="lg"
      hideFooter
    >
      {target ? (
        <ReviewFormContainer
          orderItemId={target.orderItemId}
          productId={target.productId}
          productName={target.productName}
          onSubmitted={onSubmitted}
        />
      ) : null}
    </AppDialog>
  );
}
