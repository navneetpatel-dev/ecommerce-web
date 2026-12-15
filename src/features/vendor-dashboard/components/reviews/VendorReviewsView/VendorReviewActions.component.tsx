import { Flag, MessageSquare, Pencil, Trash2 } from "lucide-react";
import type { Review } from "@/shared/api/types";
import { RecordDetailRowAction } from "@/shared/components/dialogs/RecordDetailRowAction.component";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { LABELS } from "@/shared/constants/labels";

interface VendorReviewActionsProps {
  review: Review;
  onOpenRespond: (reviewId: string) => void;
  onOpenFlag: (reviewId: string) => void;
  onRemoveReply: (reviewId: string) => void | Promise<void>;
  canFlag: boolean;
}

export function VendorReviewActions({
  review,
  onOpenRespond,
  onOpenFlag,
  onRemoveReply,
  canFlag,
}: VendorReviewActionsProps) {
  const handleRespond = () => onOpenRespond(review.id);
  const handleFlag = () => onOpenFlag(review.id);
  const handleRemove = () => onRemoveReply(review.id);

  return (
    <>
      <RecordDetailRowAction detailPresentation="review" record={review} />
      <RowActionButton
        kind={review.vendorResponse ? "edit" : undefined}
        icon={review.vendorResponse ? Pencil : MessageSquare}
        label={review.vendorResponse ? "Edit Reply" : LABELS.respondToReview}
        onClick={handleRespond}
      />
      {canFlag && !review.flaggedReason ? (
        <RowActionButton icon={Flag} label="Flag Review" onClick={handleFlag} />
      ) : null}
      {review.vendorResponse ? (
        <RowActionButton
          kind="danger"
          icon={Trash2}
          label="Remove Reply"
          onClick={handleRemove}
        />
      ) : null}
    </>
  );
}
