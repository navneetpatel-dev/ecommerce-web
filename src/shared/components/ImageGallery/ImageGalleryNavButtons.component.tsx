"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { imageLightboxStyles } from "../../styles/image-gallery/imageLightbox.styles";

interface ImageGalleryNavButtonsProps {
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  reviewMedia: boolean;
}

/** Previous / next arrows over the lightbox image. */
export function ImageGalleryNavButtons({
  canPrev,
  canNext,
  onPrev,
  onNext,
  reviewMedia,
}: ImageGalleryNavButtonsProps) {
  return (
    <>
      <Button
        type="button"
        variant="secondary"
        size="icon"
        onClick={onPrev}
        disabled={!canPrev}
        aria-label={
          reviewMedia ? LABELS.reviewMediaPrevious : LABELS.previousImage
        }
        className={imageLightboxStyles.navPrevButton}
      >
        <ChevronLeft aria-hidden strokeWidth={1.75} />
      </Button>
      <Button
        type="button"
        variant="secondary"
        size="icon"
        onClick={onNext}
        disabled={!canNext}
        aria-label={reviewMedia ? LABELS.reviewMediaNext : LABELS.nextImage}
        className={imageLightboxStyles.navNextButton}
      >
        <ChevronRight aria-hidden strokeWidth={1.75} />
      </Button>
    </>
  );
}
