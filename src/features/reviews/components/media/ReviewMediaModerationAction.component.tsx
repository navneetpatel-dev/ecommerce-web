"use client";

import { ImageGalleryLightbox } from "@/shared/components/ImageGallery/ImageGalleryLightbox.component";
import { Images } from "lucide-react";
import { useRef, useState } from "react";
import type { ReviewMediaItem } from "@/shared/api/types";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";

interface ReviewMediaModerationActionProps {
  media?: readonly ReviewMediaItem[] | null;
}

/** Moderation row action: every photo and the video of a pending review, full size. */
export function ReviewMediaModerationAction({
  media,
}: ReviewMediaModerationActionProps) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const opener = useRef<HTMLElement | null>(null);
  const openViewer = () => {
    opener.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setIndex(0);
    setOpen(true);
  };
  const restoreFocus = (event: Event) => {
    if (!opener.current?.isConnected) return;
    event.preventDefault();
    opener.current.focus({ preventScroll: true });
  };
  const items = media ?? [];
  if (items.length === 0) return null;
  const viewerItems = items.map((item, index) => ({
    id: String(index),
    url: item.url,
    kind: item.type === "VIDEO" ? ("video" as const) : ("image" as const),
  }));

  return (
    <>
      <RowActionButton
        icon={Images}
        label={formatLabel(LABELS.reviewMediaModerate, { count: items.length })}
        onClick={openViewer}
      />
      <ImageGalleryLightbox
        open={open}
        onOpenChange={setOpen}
        images={viewerItems}
        selectedIndex={index}
        onSelect={setIndex}
        onCloseAutoFocus={restoreFocus}
        productName={LABELS.reviewMediaViewerTitle}
        reviewMedia
      />
    </>
  );
}
