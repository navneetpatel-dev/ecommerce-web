"use client";

import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import dynamic from "next/dynamic";
import { LABELS } from "@/shared/constants/labels";
import { useImageViewerTrigger } from "@/shared/hooks/image-gallery/useImageViewerTrigger.hook";
import type { ImageViewerItem } from "@/shared/types/imageViewer.types";
import { cn } from "@/shared/utils/dom/cn";
import { imageLightboxStyles } from "../../styles/image-gallery/imageLightbox.styles";

const ImageGalleryLightbox = dynamic(() =>
  import("./ImageGalleryLightbox.component").then(
    (module) => module.ImageGalleryLightbox,
  ),
);

interface ImageViewerTriggerProps {
  src?: string | null;
  items?: readonly ImageViewerItem[];
  index?: number;
  title?: string;
  label?: string;
  className?: string;
  onMouseEnter?: () => void;
  onOpen?: () => void;
  children: ReactNode;
}

const stopRowActivation = (event: KeyboardEvent<HTMLButtonElement>) => {
  if (event.key === "Enter" || event.key === " ") event.stopPropagation();
};

export function ImageViewerTrigger({
  src,
  items,
  index = 0,
  title = LABELS.previewImage,
  label = LABELS.viewLargerImage,
  className,
  onMouseEnter,
  onOpen,
  children,
}: ImageViewerTriggerProps) {
  const viewer = useImageViewerTrigger(index);
  const collection = items ?? (src ? [{ id: src, url: src }] : []);
  if (!collection[index]?.url.trim()) {
    return <div className={className}>{children}</div>;
  }

  const handleOpen = (event: MouseEvent<HTMLButtonElement>) => {
    viewer.handleOpen(event);
    onOpen?.();
  };

  return (
    <>
      <button
        type="button"
        aria-label={label}
        aria-haspopup="dialog"
        className={cn(imageLightboxStyles.trigger, className)}
        onClick={handleOpen}
        onMouseEnter={onMouseEnter}
        onKeyDown={stopRowActivation}
      >
        {children}
      </button>
      {viewer.open ? (
        <ImageGalleryLightbox
          open
          onOpenChange={viewer.setOpen}
          onCloseAutoFocus={viewer.restoreFocus}
          images={collection}
          selectedIndex={viewer.selectedIndex}
          onSelect={viewer.setSelectedIndex}
          productName={title}
        />
      ) : null}
    </>
  );
}
