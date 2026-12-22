"use client";

import type { UploadedMediaAttachment } from "../../../types/form/TicketAttachmentUploader-types";
import { isVideoAttachment } from "../../../utils/form/TicketAttachmentUploader-utils";
import { AttachmentRow } from "./AttachmentRow.component";
import { ticketAttachmentUploaderStyles } from "../../../styles/form/ticketAttachmentUploader.styles";

type Props = {
  disabled?: boolean;
  items: UploadedMediaAttachment[];
  onRemove: (index: number) => void;
};

export function AttachmentList({ items, onRemove, disabled }: Props) {
  if (items.length === 0) return null;

  const viewerItems = items.map((item, index) => ({
    id: String(index),
    url: item.displayUrl ?? item.url,
    kind: isVideoAttachment(item) ? ("video" as const) : ("image" as const),
  }));
  return (
    <ul className={ticketAttachmentUploaderStyles.list}>
      {items.map((item, index) => (
        <AttachmentRow
          key={`${item.url}-${index}`}
          disabled={disabled}
          item={item}
          viewerItems={viewerItems}
          index={index}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}
