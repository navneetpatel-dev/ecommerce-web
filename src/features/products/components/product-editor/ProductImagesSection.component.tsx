"use client";

import { FileUpload } from "@/shared/components/FileUpload";
import { FormSection } from "@/shared/components/forms";
import { PRODUCT_FIELD_LIMITS } from "../../constants/listing-form/productFields";
import { productEditorFormStyles } from "../../styles/product-editor/productEditorForm.styles";
import { LABELS } from "@/shared/constants/labels";
import {
  UPLOAD_ENTITY,
  UPLOAD_PURPOSE,
} from "@/shared/constants/uploads/uploads";

interface ProductImagesSectionProps {
  imageUrls: string[];
  variantImagesCount?: number;
  draftUploadId: string;
  disabled: boolean;
  onImageUrlsChange: (urls: string[]) => void;
}

export function ProductImagesSection({
  imageUrls,
  variantImagesCount = 0,
  draftUploadId,
  disabled,
  onImageUrlsChange,
}: ProductImagesSectionProps) {
  const maxImages = PRODUCT_FIELD_LIMITS.IMAGES_MAX;
  const totalImages = imageUrls.length + variantImagesCount;
  const remainingForGeneral = Math.max(
    imageUrls.length,
    maxImages - variantImagesCount,
  );
  const overLimit = totalImages > maxImages;

  return (
    <FormSection
      title={LABELS.productFormSectionImages}
      hint={LABELS.productFormSectionImagesHint}
      columns={1}
      contentClassName={productEditorFormStyles.mediaSectionContent}
    >
      <p className="text-caption text-ink-muted" aria-live="polite">
        {`Total product images: ${totalImages} / ${maxImages} (shared across general & variant photos)`}
      </p>
      {overLimit ? (
        <p role="alert" className="text-body-sm text-danger">
          {`At most ${maxImages} images total per product (${totalImages} selected). Remove extra images before saving.`}
        </p>
      ) : null}
      <FileUpload
        mode="multiple"
        entityType={UPLOAD_ENTITY.PRODUCTS}
        entityId={draftUploadId}
        purpose={UPLOAD_PURPOSE.IMAGES}
        accept="image/png,image/jpeg,image/webp"
        valueUrls={imageUrls}
        onUploaded={onImageUrlsChange}
        label={LABELS.productImagesLabel}
        disabled={disabled}
        variant="card"
        removable
        maxFiles={remainingForGeneral}
        markFirstAsMain
      />
    </FormSection>
  );
}
