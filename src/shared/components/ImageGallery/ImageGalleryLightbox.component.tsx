"use client";

import { useEffect, useRef } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { IconCloseButton } from "@/shared/components/ui/icon-close-button";
import { ImageGalleryThumbnailStrip } from "@/shared/components/ImageGallery/ImageGalleryThumbnailStrip.component";
import { ImageGalleryLightboxStage } from "./ImageGalleryLightboxStage.component";
import { ImageGalleryNavButtons } from "./ImageGalleryNavButtons.component";
import { LABELS } from "@/shared/constants/labels";
import { useImageLightboxGestures } from "@/shared/hooks/media/useImageLightboxGestures.hook";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { galleryEdges, galleryStep } from "@/shared/utils/media/galleryStep";
import { imageLightboxStyles } from "../../styles/image-gallery/imageLightbox.styles";
import type { ImageViewerItem } from "@/shared/types/imageViewer.types";

interface ImageGalleryLightboxProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  images: readonly ImageViewerItem[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  productName: string;
  loading?: boolean;
  onCloseAutoFocus?: (event: Event) => void;
  reviewMedia?: boolean;
}

const stopParentClick = (event: { stopPropagation: () => void }) =>
  event.stopPropagation();

export function ImageGalleryLightbox({
  open,
  onOpenChange,
  images,
  selectedIndex,
  onSelect,
  productName,
  loading = false,
  onCloseAutoFocus,
  reviewMedia = false,
}: ImageGalleryLightboxProps) {
  const count = images.length;
  const safeIndex = Math.min(
    Math.max(selectedIndex, 0),
    Math.max(count - 1, 0),
  );
  const current = images[safeIndex];
  const hasMultiple = count > 1;
  const imagePosition = formatLabel(LABELS.imagePosition, {
    current: safeIndex + 1,
    total: count,
  });
  const viewportRef = useRef<HTMLDivElement>(null);

  const edges = galleryEdges(safeIndex, count);
  const goPrev = () => {
    if (edges.canPrev) onSelect(galleryStep(safeIndex, -1, count));
  };

  const goNext = () => {
    if (edges.canNext) onSelect(galleryStep(safeIndex, 1, count));
  };

  const { transform, resetTransform, viewportHandlers } =
    useImageLightboxGestures({
      enabled: open && current?.kind !== "video",
      viewportRef,
      onSwipe: (direction) => {
        if (direction < 0) goPrev();
        else goNext();
      },
    });

  useEffect(() => {
    if (!open) resetTransform();
  }, [open, resetTransform]);

  useEffect(() => {
    if (!open) return;
    resetTransform();
  }, [safeIndex, open, resetTransform]);

  const handleKeyDown = (event: {
    key: string;
    target: EventTarget | null;
    preventDefault: () => void;
  }) => {
    if (event.target instanceof HTMLVideoElement) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        presentation="fullscreen"
        className={imageLightboxStyles.dialog}
        bodyClassName={imageLightboxStyles.dialogBody}
        hideCloseButton
        aria-describedby={undefined}
        onKeyDown={handleKeyDown}
        onClick={stopParentClick}
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <div className={imageLightboxStyles.modalContainer}>
          <header className={imageLightboxStyles.header}>
            <DialogTitle className={imageLightboxStyles.title}>
              {productName}
            </DialogTitle>
            {hasMultiple ? (
              <p
                className={imageLightboxStyles.counterBadge}
                aria-live="polite"
              >
                {imagePosition}
              </p>
            ) : null}
            <DialogClose asChild>
              <IconCloseButton
                variant="dialog"
                className={imageLightboxStyles.closeButton}
              />
            </DialogClose>
          </header>
          <div
            ref={viewportRef}
            {...viewportHandlers}
            className={imageLightboxStyles.viewport}
          >
            <div
              className={imageLightboxStyles.transformLayer}
              style={{
                transform: `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${transform.scale})`,
              }}
            >
              <ImageGalleryLightboxStage
                current={current}
                productName={productName}
                loading={loading}
              />
            </div>

            {hasMultiple ? (
              <ImageGalleryNavButtons
                canPrev={edges.canPrev}
                canNext={edges.canNext}
                onPrev={goPrev}
                onNext={goNext}
                reviewMedia={reviewMedia}
              />
            ) : null}
          </div>

          {hasMultiple ? (
            <div className={imageLightboxStyles.filmstrip}>
              <ImageGalleryThumbnailStrip
                images={images}
                selectedIndex={safeIndex}
                onSelect={onSelect}
                productName={productName}
                orientation="horizontal"
                reviewMedia={reviewMedia}
                className={imageLightboxStyles.thumbnailStrip}
                thumbClassName={imageLightboxStyles.thumbnailThumb}
              />
            </div>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
