"use client";

import type { ChangeEvent } from "react";
import { FileUpload } from "@/shared/components/FileUpload";
import {
  FormActions,
  FormFieldFrame,
  FormSection,
} from "@/shared/components/forms";
import { Button } from "@/shared/components/ui/button";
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

  return (
    <FormSection
      title={LABELS.promoBannerEditSection}
      hint={LABELS.promoBannerEditSectionHint}
      className={promoBannerSectionStyles.editSection}
    >
      <FormFieldFrame
        label={LABELS.promoBannerTitle}
        className={promoBannerSectionStyles.colSpan2}
      >
        <Input value={editTitle} onChange={handleTitleChange} />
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
      <FormActions className={promoBannerSectionStyles.colSpan2}>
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
          disabled={saving || !editImageUrl}
          onClick={onSaveEdit}
        >
          {LABELS.savePromoBanner}
        </Button>
      </FormActions>
    </FormSection>
  );
}
