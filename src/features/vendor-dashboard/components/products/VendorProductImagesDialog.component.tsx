"use client";

import { Images } from "lucide-react";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { ProductEditImagesSection } from "@/features/products";
import { LABELS } from "@/shared/constants/labels";

interface VendorProductImagesDialogProps {
  productId: string;
  productName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged?: () => void;
}

/** Manage product images: list, replace/delete, reassign variant, set primary, add new. */
export function VendorProductImagesDialog({
  productId,
  productName,
  open,
  onOpenChange,
  onChanged,
}: VendorProductImagesDialogProps) {
  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      icon={Images}
      eyebrow="Product media"
      title={LABELS.manageProductImages}
      description={productName}
      size="2xl"
      hideFooter
    >
      <ProductEditImagesSection
        productId={productId}
        open={open}
        onChanged={onChanged}
      />
    </AppDialog>
  );
}
