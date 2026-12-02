"use client";

import type { ChangeEvent } from "react";
import { FileUpload } from "@/shared/components/FileUpload";
import { FormFieldFrame } from "@/shared/components/forms";
import { Button } from "@/shared/components/ui/button";
import { DialogFooter } from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { NumberInput } from "@/shared/components/forms/NumberInput.component";
import { LABELS } from "@/shared/constants/labels";
import {
  UPLOAD_ENTITY,
  UPLOAD_PURPOSE,
} from "@/shared/constants/uploads/uploads";
import {
  PROMO_BANNER_LINK_TYPE,
  type PromoBannerLinkType,
  type PromoBannerStatus,
} from "@/shared/constants/statuses";
import { PromoBannerSelectFields } from "./PromoBannerSelectFields.component";
import { PromoBannerTargetField } from "./PromoBannerTargetField.component";
import { promoBannerSectionStyles } from "./adminPromoBanners.styles";
import {
  PROMO_BANNER_TITLE_MAX_LENGTH,
  getBannerLinkUrlError,
} from "./promoBannerValidation";

interface PromoBannerEditFormProps {
  bannerId: string;
  editTitle: string;
  onEditTitleChange: (value: string) => void;
  editImageUrl: string | null;
  onEditImageUploaded: (url: string | null) => void;
  editLinkType?: PromoBannerLinkType;
  onEditLinkTypeChange?: (value: PromoBannerLinkType) => void;
  editLinkUrl?: string;
  onEditLinkUrlChange?: (value: string) => void;
  editLinkTargetId?: string;
  onEditLinkTargetIdChange?: (value: string) => void;
  editStatus: PromoBannerStatus;
  onEditStatusChange: (value: PromoBannerStatus) => void;
  editPriority: string;
  onEditPriorityChange: (value: string) => void;
  saving: boolean;
  onCancelEdit: () => void;
  onSaveEdit: () => void;
}

export function PromoBannerEditForm({
  bannerId,
  editTitle,
  onEditTitleChange,
  editImageUrl,
  onEditImageUploaded,
  editLinkType = PROMO_BANNER_LINK_TYPE.URL,
  onEditLinkTypeChange,
  editLinkUrl = "",
  onEditLinkUrlChange,
  editLinkTargetId = "",
  onEditLinkTargetIdChange,
  editStatus,
  onEditStatusChange,
  editPriority,
  onEditPriorityChange,
  saving,
  onCancelEdit,
  onSaveEdit,
}: PromoBannerEditFormProps) {
  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) =>
    onEditTitleChange(event.target.value);
  const handlePriorityChange = (value: number | undefined) =>
    onEditPriorityChange(value == null ? "" : String(value));
  const hasInvalidTarget =
    editLinkType === PROMO_BANNER_LINK_TYPE.URL
      ? Boolean(getBannerLinkUrlError(editLinkUrl))
      : !editLinkTargetId.trim();

  return (
    <>
      <div className="grid grid-cols-1 gap-4 py-2 sm:grid-cols-2">
        <FormFieldFrame
          label={LABELS.promoBannerTitle}
          className={promoBannerSectionStyles.colSpan2}
          counter={{ value: editTitle, max: PROMO_BANNER_TITLE_MAX_LENGTH }}
        >
          <Input
            value={editTitle}
            maxLength={PROMO_BANNER_TITLE_MAX_LENGTH}
            onChange={handleTitleChange}
          />
        </FormFieldFrame>
        <FormFieldFrame
          label={LABELS.promoBannerImage}
          className={promoBannerSectionStyles.colSpan2}
        >
          <FileUpload
            entityType={UPLOAD_ENTITY.BANNERS}
            entityId={bannerId}
            purpose={UPLOAD_PURPOSE.IMAGE}
            accept="image/png,image/jpeg,image/webp"
            valueUrl={editImageUrl}
            onUploaded={onEditImageUploaded}
            disabled={saving}
            label={LABELS.replaceImage}
          />
        </FormFieldFrame>
        {onEditLinkTypeChange &&
        onEditLinkTargetIdChange &&
        onEditLinkUrlChange ? (
          <>
            <div className={promoBannerSectionStyles.colSpan2}>
              <PromoBannerSelectFields
                linkType={editLinkType}
                status={editStatus}
                onLinkTypeChange={onEditLinkTypeChange}
                onLinkTargetIdChange={onEditLinkTargetIdChange}
                onStatusChange={onEditStatusChange}
              />
            </div>
            <PromoBannerTargetField
              linkType={editLinkType}
              linkUrl={editLinkUrl}
              onLinkUrlChange={onEditLinkUrlChange}
              linkTargetId={editLinkTargetId}
              onLinkTargetIdChange={onEditLinkTargetIdChange}
            />
          </>
        ) : null}
        <FormFieldFrame label={LABELS.promoBannerPriority}>
          <NumberInput
            value={editPriority === "" ? undefined : Number(editPriority)}
            step={1}
            onChange={handlePriorityChange}
          />
        </FormFieldFrame>
      </div>
      <DialogFooter className="flex items-center justify-end gap-3 pt-4 border-t border-line/80">
        <Button
          size="sm"
          variant="outline"
          disabled={saving}
          onClick={onCancelEdit}
        >
          {LABELS.cancel}
        </Button>
        <Button
          size="sm"
          disabled={
            saving || !editImageUrl || !editTitle.trim() || hasInvalidTarget
          }
          onClick={onSaveEdit}
        >
          {LABELS.savePromoBanner}
        </Button>
      </DialogFooter>
    </>
  );
}
