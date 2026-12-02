import { useCallback } from "react";
import { CircleX } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { AdminConfirmAction } from "../../shared/AdminConfirmAction.component";
import type { ProductDetail } from "@/shared/api/types";

interface ProductModerationRowActionsProps {
  product: ProductDetail;
  rowBusy: boolean;
  onApprove: (id: string, reviewRevision?: string) => void | Promise<unknown>;
  onReject: (
    id: string,
    note: string,
    reviewRevision?: string,
  ) => void | Promise<unknown>;
  onPreview?: (product: ProductDetail) => void;
}

export function ProductModerationRowActions({
  product,
  rowBusy,
  onApprove,
  onReject,
}: ProductModerationRowActionsProps) {
  // Returned to the dialog, which stays open and shows why when the API refuses.
  const handleApprove = useCallback(
    () => onApprove(product.id, product.reviewRevision),
    [onApprove, product.id, product.reviewRevision],
  );

  const handleReject = useCallback(
    (note?: string) => onReject(product.id, note ?? "", product.reviewRevision),
    [onReject, product.id, product.reviewRevision],
  );

  const approveDescription = formatLabel(LABELS.confirmApproveProductBody, {
    name: product.name,
  });

  const rejectDescription = formatLabel(LABELS.confirmRejectProductBody, {
    name: product.name,
  });

  return (
    <>
      <AdminConfirmAction
        label={LABELS.approve}
        tone="success"
        dialogVariant="success"
        title={LABELS.confirmApproveProductTitle}
        description={approveDescription}
        confirmLabel={LABELS.approve}
        onConfirm={handleApprove}
        disabled={rowBusy}
      />
      <AdminConfirmAction
        label={LABELS.reject}
        icon={CircleX}
        tone="danger"
        dialogVariant="danger"
        title={LABELS.confirmRejectProductTitle}
        description={rejectDescription}
        confirmLabel={LABELS.reject}
        requireReason
        reasonLabel={LABELS.rejectionNote}
        reasonHint={LABELS.enterRejectionNote}
        onConfirm={handleReject}
        disabled={rowBusy}
      />
    </>
  );
}
