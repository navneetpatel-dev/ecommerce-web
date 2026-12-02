"use client";

import { Trash2 } from "lucide-react";
import { FileUpload } from "@/shared/components/FileUpload";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import {
  UPLOAD_ENTITY,
  UPLOAD_PURPOSE,
} from "@/shared/constants/uploads/uploads";
import { PRODUCT_FIELD_LIMITS } from "../../../constants/listing-form/productFields";
import type {
  VariantDraft,
  VariantDraftErrors,
} from "../../../utils/product-editor/variantDrafts";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { VariantCard } from "./VariantCard.component";
import { VariantFields } from "./VariantFields.component";

interface VariantDraftRowProps {
  draft: VariantDraft;
  draftUploadId?: string;
  totalImagesCount?: number;
  errors?: VariantDraftErrors;
  disabled: boolean;
  onPatch: (key: string, patch: Partial<VariantDraft>) => void;
  onRemove: (key: string) => void;
  index: number;
}

export function VariantDraftRow({
  draft,
  draftUploadId,
  totalImagesCount,
  errors,
  disabled,
  onPatch,
  onRemove,
  index,
}: VariantDraftRowProps) {
  const maxImages = PRODUCT_FIELD_LIMITS.IMAGES_MAX;
  const ownCount = draft.imageUrls?.length ?? 0;
  const usedCount = totalImagesCount ?? ownCount;
  const otherCount = Math.max(0, usedCount - ownCount);
  const maxForVariant = Math.max(ownCount, maxImages - otherCount);
  const remainingSlots = Math.max(0, maxImages - usedCount);
  const handleChange = (patch: Partial<VariantDraft>) =>
    onPatch(draft.key, patch);
  const handleRemove = () => onRemove(draft.key);
  const actions = (
    <Button
      type="button"
      variant="outline"
      size="sm"
      aria-label={LABELS.removeVariant}
      disabled={disabled}
      onClick={handleRemove}
    >
      <Trash2 aria-hidden />
      <span>{LABELS.removeVariant}</span>
    </Button>
  );
  return (
    <VariantCard
      title={formatLabel(LABELS.variantNumber, { number: index + 1 })}
      actions={actions}
    >
      <VariantFields
        draft={draft}
        errors={errors}
        disabled={disabled}
        onChange={handleChange}
      />
      {draftUploadId ? (
        <div className="space-y-1.5">
          <p className="text-caption text-ink-muted" aria-live="polite">
            {`Variant photos: ${ownCount} (${remainingSlots} of ${maxImages} product slots remaining)`}
          </p>
          <FileUpload
            mode="multiple"
            entityType={UPLOAD_ENTITY.PRODUCTS}
            entityId={draftUploadId}
            purpose={UPLOAD_PURPOSE.IMAGES}
            accept="image/png,image/jpeg,image/webp"
            valueUrls={draft.imageUrls ?? []}
            onUploaded={(urls) => handleChange({ imageUrls: urls })}
            label={LABELS.productImagesLabel}
            disabled={disabled}
            variant="card"
            removable
            maxFiles={maxForVariant}
          />
        </div>
      ) : null}
    </VariantCard>
  );
}
