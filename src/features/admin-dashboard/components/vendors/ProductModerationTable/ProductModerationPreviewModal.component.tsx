"use client";

import { useQuery } from "@tanstack/react-query";
import { Package } from "lucide-react";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { Button } from "@/shared/components/ui/button";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { LABELS } from "@/shared/constants/labels";
import type { ProductDetail } from "@/shared/api/types";
import { AdminConfirmAction } from "../../shared/AdminConfirmAction.component";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { ProductRecordDetailView } from "@/shared/components/dialogs/product-view/ProductRecordDetailView.component";
import { productsApi } from "@/features/products";
import { ReviewChanges } from "../ReviewChanges/ReviewChanges.component";

interface ProductModerationPreviewModalProps {
  product: ProductDetail | null;
  onClose: () => void;
  onApprove: (id: string, reviewRevision?: string) => void | Promise<unknown>;
  onReject: (
    id: string,
    note: string,
    reviewRevision?: string,
  ) => void | Promise<unknown>;
  rowBusy?: boolean;
}

export function ProductModerationPreviewModal({
  product,
  onClose,
  onApprove,
  onReject,
  rowBusy = false,
}: ProductModerationPreviewModalProps) {
  const detailQuery = useQuery({
    queryKey: ["products", "detail", product?.id],
    queryFn: () => productsApi.detail(product!.id),
    enabled: Boolean(product?.id),
  });

  if (!product) return null;

  const handleOpenChange = (open: boolean) => {
    if (!open) onClose();
  };

  const handleApprove = async () => {
    await onApprove(product.id, (detailQuery.data ?? product).reviewRevision);
    onClose();
  };

  const handleReject = async (note?: string) => {
    await onReject(
      product.id,
      note ?? "",
      (detailQuery.data ?? product).reviewRevision,
    );
    onClose();
  };

  const active = detailQuery.data ?? product;

  const approveDesc = formatLabel(LABELS.confirmApproveProductBody, {
    name: active.name,
  });
  const rejectDesc = formatLabel(LABELS.confirmRejectProductBody, {
    name: active.name,
  });

  return (
    <AppDialog
      open={Boolean(product)}
      onOpenChange={handleOpenChange}
      icon={Package}
      eyebrow="Pending product moderation"
      title={active.name}
      headerExtra={<StatusBadge status={active.status} />}
      size="2xl"
      footer={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            className="rounded-xl border-line-strong/80 hover:bg-brand-subtle hover:text-brand"
          >
            {LABELS.close}
          </Button>

          <div className="flex items-center gap-2.5">
            <AdminConfirmAction
              label={LABELS.reject}
              tone="danger"
              inline
              dialogVariant="danger"
              title={LABELS.confirmRejectProductTitle}
              description={rejectDesc}
              confirmLabel={LABELS.reject}
              requireReason
              reasonLabel={LABELS.rejectionNote}
              reasonHint={LABELS.enterRejectionNote}
              onConfirm={handleReject}
              disabled={rowBusy}
            />
            <AdminConfirmAction
              label={LABELS.approve}
              tone="success"
              inline
              dialogVariant="success"
              title={LABELS.confirmApproveProductTitle}
              description={approveDesc}
              confirmLabel={LABELS.approve}
              onConfirm={handleApprove}
              disabled={rowBusy}
            />
          </div>
        </div>
      }
    >
      <ReviewChanges productId={product.id} />
      <ProductRecordDetailView
        product={active as unknown as Record<string, unknown>}
      />
    </AppDialog>
  );
}
