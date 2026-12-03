"use client";

import { ImageGalleryLightbox } from "@/shared/components/ImageGallery/ImageGalleryLightbox.component";
import type { ReviewMediaItem } from "@/shared/api/types";
import { useRef } from "react";
import { LABELS } from "@/shared/constants/labels";
import { useReviewMediaGallery } from "../../hooks/media/useReviewMediaGallery.hook";
import { reviewMediaGalleryStyles as styles } from "../../styles/media/reviewMediaGallery.styles";
import { ReviewMediaThumbList } from "./ReviewMediaThumbList.component";

interface ReviewMediaGalleryProps {
  media?: readonly ReviewMediaItem[] | null;
}

/**
 * A review's photos and video as thumbnails; one opens full size in a viewer
 * that steps through the rest (buttons, ← / →, swipe), stopping at both ends.
 */
export function ReviewMediaGallery({ media }: ReviewMediaGalleryProps) {
  const items = media ?? [];
  const gallery = useReviewMediaGallery();
  const viewerItems = items.map((item, index) => ({
    id: String(index),
    url: item.url,
    kind: item.type === "VIDEO" ? ("video" as const) : ("image" as const),
  }));
  const openerRef = useRef<HTMLButtonElement>(null);
  const openFromThumbnail = (index: number, trigger: HTMLButtonElement) => {
    openerRef.current = trigger;
    gallery.handleOpen(index);
  };
  const restoreThumbnailFocus = (event: Event) => {
    if (!openerRef.current?.isConnected) return;
    event.preventDefault();
    openerRef.current.focus({ preventScroll: true });
  };
  if (items.length === 0) return null;

  return (
    <>
      <ReviewMediaThumbList
        items={items}
        onOpen={openFromThumbnail}
        className={styles.list}
        label={LABELS.reviewMediaGalleryAria}
      />
      <ImageGalleryLightbox
        open={gallery.open}
        onOpenChange={gallery.handleOpenChange}
        images={viewerItems}
        selectedIndex={gallery.index}
        onSelect={gallery.handleOpen}
        onCloseAutoFocus={restoreThumbnailFocus}
        productName={LABELS.reviewMediaViewerTitle}
        reviewMedia
      />
    </>
  );
}
