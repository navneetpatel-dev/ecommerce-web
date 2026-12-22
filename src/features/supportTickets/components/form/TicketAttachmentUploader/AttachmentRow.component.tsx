"use client";

import type { ImageViewerItem } from "@/shared/types/imageViewer.types";
import { useCallback } from "react";
import { PreviewableMediaImage } from "@/shared/components/ImageGallery/PreviewableMediaImage.component";
import { LABELS } from "@/shared/constants/labels";
import type { UploadedMediaAttachment } from "../../../types/form/TicketAttachmentUploader-types";
import { isVideoAttachment } from "../../../utils/form/TicketAttachmentUploader-utils";
import { ticketAttachmentUploaderStyles } from "../../../styles/form/ticketAttachmentUploader.styles";

interface AttachmentRowProps {
  item: UploadedMediaAttachment;
  disabled?: boolean;
  index: number;
  viewerItems: readonly ImageViewerItem[];
  onRemove: (index: number) => void;
}

/** One attachment tile with its own remove handler. */
export function AttachmentRow({
  item,
  index,
  disabled,
  onRemove,
  viewerItems,
}: AttachmentRowProps) {
  const handleRemove = useCallback(() => {
    onRemove(index);
  }, [index, onRemove]);

  return (
    <li className={ticketAttachmentUploaderStyles.item}>
      <div className={ticketAttachmentUploaderStyles.preview}>
        {isVideoAttachment(item) ? (
          <video
            src={item.displayUrl ?? item.url}
            className={ticketAttachmentUploaderStyles.video}
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : (
          <PreviewableMediaImage
            items={viewerItems}
            index={index}
            src={item.displayUrl ?? item.url}
            alt=""
            sizes="80px"
            imageClassName={ticketAttachmentUploaderStyles.img}
          />
        )}
      </div>
      <button
        type="button"
        className={ticketAttachmentUploaderStyles.removeBtn}
        disabled={disabled}
        onClick={handleRemove}
      >
        {LABELS.ticketRemoveAttachment}
      </button>
    </li>
  );
}
