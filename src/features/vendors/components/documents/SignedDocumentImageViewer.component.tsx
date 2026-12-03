"use client";

import { ImageGalleryLightbox } from "@/shared/components/ImageGallery/ImageGalleryLightbox.component";
import { LABELS } from "@/shared/constants/labels";
import type { useSignedDocumentPreview } from "../../hooks/useSignedDocumentPreview.hook";

const keepDocumentSelected = () => {};

export function SignedDocumentImageViewer({
  preview,
}: {
  preview: ReturnType<typeof useSignedDocumentPreview>;
}) {
  if (!preview.image) return null;
  return (
    <ImageGalleryLightbox
      open
      onOpenChange={preview.onOpenChange}
      onCloseAutoFocus={preview.restoreFocus}
      images={[preview.image]}
      selectedIndex={0}
      onSelect={keepDocumentSelected}
      productName={LABELS.kycChecklist}
    />
  );
}
