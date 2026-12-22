"use client";

import { useId, useRef, type ChangeEvent } from "react";
import { FormError } from "@/shared/components/forms/FormError.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import {
  getAcceptForUpload,
  getImageUploadHintKey,
} from "@/shared/constants/imageSpecs";
import {
  UPLOAD_ENTITY,
  UPLOAD_PURPOSE,
} from "@/shared/constants/uploads/uploads";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import {
  BUG_MAX_RECORDING_SECONDS,
  BUG_MAX_RECORDINGS,
  BUG_MAX_SCREENSHOTS,
  TICKET_MAX_IMAGES,
  TICKET_MAX_VIDEO_SECONDS,
  TICKET_MAX_VIDEOS,
} from "@/shared/constants/media/mediaLimits";
import { AttachmentList } from "./AttachmentList.component";
import { isVideoAttachment } from "../../../utils/form/TicketAttachmentUploader-utils";
import { useFileProcessor } from "../../../hooks/form/useFileProcessor.hook";
import { ticketAttachmentUploaderStyles } from "../../../styles/form/ticketAttachmentUploader.styles";
import type { Props } from "../../../types/form/TicketAttachmentUploader-types";

export type { UploadedMediaAttachment } from "../../../types/form/TicketAttachmentUploader-types";

export function TicketAttachmentUploader({
  mode = "ticket",
  entityType = mode === "bug"
    ? UPLOAD_ENTITY.BUG_REPORTS
    : UPLOAD_ENTITY.TICKETS,
  entityId,
  value,
  onChange,
  onUploadingChange,
  disabled,
  label,
  existingImageCount = 0,
  existingVideoCount = 0,
}: Props) {
  const inputId = useId();
  const fileRef = useRef<HTMLInputElement>(null);

  const purpose = UPLOAD_PURPOSE.ATTACHMENTS;
  const accept = getAcceptForUpload(entityType, purpose);
  const hintKey = getImageUploadHintKey(entityType, purpose);
  const hintText = hintKey ? formatLabel(LABELS[hintKey], { mb: "5" }) : null;

  const maxImages = mode === "bug" ? BUG_MAX_SCREENSHOTS : TICKET_MAX_IMAGES;
  const maxVideos = mode === "bug" ? BUG_MAX_RECORDINGS : TICKET_MAX_VIDEOS;
  const maxVideoSeconds =
    mode === "bug" ? BUG_MAX_RECORDING_SECONDS : TICKET_MAX_VIDEO_SECONDS;

  const imageCount =
    existingImageCount + value.filter((a) => !isVideoAttachment(a)).length;
  const videoCount =
    existingVideoCount + value.filter((a) => isVideoAttachment(a)).length;

  const { error, status, pending, processFile } = useFileProcessor({
    mode,
    entityType,
    entityId,
    value,
    onChange,
    onUploadingChange,
    imageCount,
    videoCount,
    maxImages,
    maxVideos,
    maxVideoSeconds,
    fileRef,
  });

  const onPick = (list: FileList | null) => {
    if (!list?.length) return;
    void processFile(list[0]!);
  };

  const handleUploadClick = () => {
    fileRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    onPick(event.target.files);
  };

  const removeAt = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  return (
    <div className={ticketAttachmentUploaderStyles.root}>
      {label ? (
        <p className={ticketAttachmentUploaderStyles.label}>{label}</p>
      ) : null}
      {hintText ? (
        <p className={ticketAttachmentUploaderStyles.hint}>{hintText}</p>
      ) : null}
      <div className={ticketAttachmentUploaderStyles.btnRow}>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled || pending || !entityId}
          onClick={handleUploadClick}
        >
          {pending ? LABELS.uploading : LABELS.uploadFiles}
        </Button>
        <input
          id={inputId}
          ref={fileRef}
          type="file"
          className={ticketAttachmentUploaderStyles.fileInput}
          accept={accept}
          disabled={disabled || pending}
          tabIndex={-1}
          aria-label={LABELS.uploadFiles}
          onChange={handleFileChange}
        />
      </div>
      <p className={ticketAttachmentUploaderStyles.counterText}>
        {formatLabel(LABELS.attachmentCounter, {
          count: imageCount,
          max: maxImages,
          videoCount,
          videoMax: maxVideos,
        })}
      </p>
      {status ? (
        <p className={ticketAttachmentUploaderStyles.statusText}>{status}</p>
      ) : null}
      <AttachmentList
        disabled={disabled || pending}
        items={value}
        onRemove={removeAt}
      />
      <FormError
        error={error ? new Error(error) : null}
        fallback={LABELS.uploadFailed}
      />
    </div>
  );
}

/** Alias for bug reports with SCREENSHOT / SCREEN_RECORDING mapping. */
export function BugAttachmentUploader(
  props: Omit<Props, "mode" | "entityType">,
) {
  return (
    <TicketAttachmentUploader
      {...props}
      mode="bug"
      entityType={UPLOAD_ENTITY.BUG_REPORTS}
    />
  );
}
