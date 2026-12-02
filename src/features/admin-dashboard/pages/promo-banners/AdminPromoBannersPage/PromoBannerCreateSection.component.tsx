"use client";

import type { ChangeEvent } from "react";
import { ImagePlus } from "lucide-react";
import { FileUpload } from "@/shared/components/FileUpload";
import { FormFieldFrame } from "@/shared/components/forms";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { NumberInput } from "@/shared/components/forms/NumberInput.component";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { LABELS } from "@/shared/constants/labels";
import {
  UPLOAD_ENTITY,
  UPLOAD_PURPOSE,
} from "@/shared/constants/uploads/uploads";
import type {
  PromoBannerLinkType,
  PromoBannerStatus,
} from "@/shared/constants/statuses";
import { PromoBannerSelectFields } from "./PromoBannerSelectFields.component";
import { PromoBannerTargetField } from "./PromoBannerTargetField.component";
import { PROMO_BANNER_TITLE_MAX_LENGTH } from "./promoBannerValidation";

export interface PromoBannerCreateDialogProps {
  open?: boolean;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onToggle?: () => void;
  draftId: string;
  title: string;
  onTitleChange: (value: string) => void;
  imageUrl: string | null;
  onImageUploaded: (url: string | null) => void;
  linkType: PromoBannerLinkType;
  onLinkTypeChange: (value: PromoBannerLinkType) => void;
  status: PromoBannerStatus;
  onStatusChange: (value: PromoBannerStatus) => void;
  linkUrl: string;
  onLinkUrlChange: (value: string) => void;
  linkTargetId: string;
  onLinkTargetIdChange: (value: string) => void;
  priority: string;
  onPriorityChange: (value: string) => void;
  saving: boolean;
  message: string | null;
  canSubmit: boolean;
  disableHint: string;
  onCreate: () => void;
}

export function PromoBannerCreateDialog({
  open,
  isOpen,
  onOpenChange,
  onToggle,
  draftId,
  title,
  onTitleChange,
  imageUrl,
  onImageUploaded,
  linkType,
  onLinkTypeChange,
  status,
  onStatusChange,
  linkUrl,
  onLinkUrlChange,
  linkTargetId,
  onLinkTargetIdChange,
  priority,
  onPriorityChange,
  saving,
  message,
  canSubmit,
  disableHint,
  onCreate,
}: PromoBannerCreateDialogProps) {
  const isDialogOpen = open ?? isOpen ?? false;
  const handleOpenChange = (val: boolean) => {
    onOpenChange?.(val);
    if (!val && onToggle) onToggle();
  };

  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) =>
    onTitleChange(event.target.value);
  const handlePriorityChange = (value: number | undefined) =>
    onPriorityChange(value == null ? "" : String(value));

  return (
    <AppDialog
      open={isDialogOpen}
      onOpenChange={handleOpenChange}
      icon={ImagePlus}
      eyebrow="Storefront merchandising"
      title={LABELS.promoBannerFormSection}
      description={LABELS.promoBannerFormSectionHint}
      size="lg"
      submitting={saving}
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            className="rounded-xl"
            disabled={saving}
            onClick={() => handleOpenChange(false)}
          >
            {LABELS.cancel}
          </Button>
          <DisabledActionHint disabled={!canSubmit} message={disableHint}>
            <Button
              type="button"
              className="rounded-xl"
              disabled={saving || !canSubmit}
              onClick={onCreate}
            >
              {saving ? LABELS.loading : LABELS.createPromoBanner}
            </Button>
          </DisabledActionHint>
        </div>
      }
    >
      <AppDialogSection
        title="Banner details"
        hint="Upload artwork, set link destination, and choose priority."
        icon={ImagePlus}
      >
        <div className="space-y-4">
          <FormFieldFrame
            label={LABELS.promoBannerTitle}
            htmlFor="banner-title"
            counter={{ value: title, max: PROMO_BANNER_TITLE_MAX_LENGTH }}
          >
            <Input
              id="banner-title"
              value={title}
              maxLength={PROMO_BANNER_TITLE_MAX_LENGTH}
              onChange={handleTitleChange}
              placeholder="e.g. Summer Flash Sale, 50% Off Electronics"
            />
          </FormFieldFrame>

          <FormFieldFrame label={LABELS.promoBannerImage}>
            <FileUpload
              entityType={UPLOAD_ENTITY.BANNERS}
              entityId={draftId}
              purpose={UPLOAD_PURPOSE.IMAGE}
              accept="image/png,image/jpeg,image/webp"
              valueUrl={imageUrl}
              onUploaded={onImageUploaded}
              disabled={saving}
            />
          </FormFieldFrame>

          <PromoBannerSelectFields
            linkType={linkType}
            status={status}
            onLinkTypeChange={onLinkTypeChange}
            onLinkTargetIdChange={onLinkTargetIdChange}
            onStatusChange={onStatusChange}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <PromoBannerTargetField
              linkType={linkType}
              linkUrl={linkUrl}
              onLinkUrlChange={onLinkUrlChange}
              linkTargetId={linkTargetId}
              onLinkTargetIdChange={onLinkTargetIdChange}
            />

            <FormFieldFrame
              label={LABELS.promoBannerPriority}
              htmlFor="banner-priority"
            >
              <NumberInput
                id="banner-priority"
                value={priority === "" ? undefined : Number(priority)}
                step={1}
                onChange={handlePriorityChange}
              />
            </FormFieldFrame>
          </div>

          {message ? (
            <p className="text-body-sm font-medium text-ink">{message}</p>
          ) : disableHint && !canSubmit ? (
            <p className="text-body-sm text-ink-muted">{disableHint}</p>
          ) : null}
        </div>
      </AppDialogSection>
    </AppDialog>
  );
}

// Export alias for backwards compatibility
export const PromoBannerCreateSection = PromoBannerCreateDialog;
export type PromoBannerCreateSectionProps = PromoBannerCreateDialogProps;
