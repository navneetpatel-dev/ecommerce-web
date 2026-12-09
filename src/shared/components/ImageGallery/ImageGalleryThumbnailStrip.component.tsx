"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { motionSafeScrollBehavior } from "@/shared/utils/a11y/scrollMotion";
import { Play } from "lucide-react";
import type { ImageViewerItem } from "@/shared/types/imageViewer.types";
import { Button } from "@/shared/components/ui/button";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { LABELS } from "@/shared/constants/labels";
import { cn } from "@/shared/utils/dom/cn";
import { scrollWithinContainer } from "@/shared/utils/dom/scrollWithinContainer";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { imageLightboxStyles } from "../../styles/image-gallery/imageLightbox.styles";

interface ImageGalleryThumbnailStripProps {
  images: readonly ImageViewerItem[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  onPreview?: (opener: HTMLButtonElement) => void;
  productName: string;
  orientation?: "horizontal" | "vertical" | "responsive";
  className?: string;
  thumbClassName?: string;
  reviewMedia?: boolean;
}

export function ImageGalleryThumbnailStrip({
  images,
  selectedIndex,
  onSelect,
  onPreview,
  productName,
  orientation = "horizontal",
  className,
  thumbClassName,
  reviewMedia = false,
}: ImageGalleryThumbnailStripProps) {
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const selected = strip.querySelector<HTMLElement>(
      '[aria-selected="true"], [aria-current="true"]',
    );
    // Scroll the strip only — never the page (scrollIntoView would move the window too).
    if (selected)
      scrollWithinContainer(strip, selected, motionSafeScrollBehavior());
  }, [selectedIndex]);

  if (images.length <= 1) return null;

  const selectThumb =
    (index: number) => (event: MouseEvent<HTMLButtonElement>) => {
      onSelect(index);
      onPreview?.(event.currentTarget);
    };

  const isHorizontal =
    orientation === "horizontal" || orientation === "responsive";

  return (
    <div
      ref={stripRef}
      role={onPreview ? "group" : "tablist"}
      aria-label={
        reviewMedia
          ? LABELS.reviewMediaViewerThumbs
          : LABELS.imageGalleryThumbnails
      }
      className={cn(
        "flex w-full min-w-0 gap-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        isHorizontal &&
          "flex-nowrap overflow-x-auto overscroll-x-contain touch-pan-x",
        orientation === "vertical" &&
          "min-h-0 flex-col overflow-y-auto overflow-x-hidden overscroll-y-contain",
        orientation === "responsive" &&
          "lg:min-h-0 lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:touch-auto",
        className,
      )}
    >
      {images.map((img, index) => (
        <Button
          key={img.id}
          type="button"
          role={onPreview ? undefined : "tab"}
          aria-haspopup={onPreview ? "dialog" : undefined}
          variant="outline"
          size="icon-sm"
          aria-selected={onPreview ? undefined : index === selectedIndex}
          aria-current={
            onPreview && index === selectedIndex ? "true" : undefined
          }
          onClick={selectThumb(index)}
          className={cn(
            "relative shrink-0 overflow-hidden rounded-lg border p-0",
            thumbClassName,
            index === selectedIndex
              ? "border-brand ring-1 ring-brand/40"
              : "border-line hover:border-ink/30",
          )}
          aria-label={
            reviewMedia
              ? formatLabel(LABELS.reviewMediaShow, {
                  index: index + 1,
                  total: images.length,
                })
              : formatLabel(LABELS.productImageView, {
                  name: productName,
                  index: index + 1,
                })
          }
        >
          {img.kind === "video" ? (
            <Play className={imageLightboxStyles.videoThumb} aria-hidden />
          ) : (
            <MediaImage
              src={img.url}
              alt={formatLabel(LABELS.productImageView, {
                name: productName,
                index: index + 1,
              })}
              unavailableLabel={LABELS.imageNotAvailable}
              sizes="72px"
              unoptimized={img.unoptimized}
              imageClassName="object-cover"
            />
          )}
        </Button>
      ))}
    </div>
  );
}
