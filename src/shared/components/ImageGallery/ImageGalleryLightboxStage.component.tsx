"use client";

import { Skeleton } from "@/shared/components/ui/skeleton";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { LABELS } from "@/shared/constants/labels";
import {
  IMAGE_GALLERY_LIGHTBOX_QUALITY,
  IMAGE_GALLERY_LIGHTBOX_SIZES,
} from "@/shared/constants/media/imageGallery";
import type { ImageViewerItem } from "@/shared/types/imageViewer.types";
import { imageLightboxStyles } from "../../styles/image-gallery/imageLightbox.styles";

interface ImageGalleryLightboxStageProps {
  current: ImageViewerItem | undefined;
  productName: string;
  loading: boolean;
}

/** What the lightbox shows right now: a loading skeleton, a video, or the picture. */
export function ImageGalleryLightboxStage({
  current,
  productName,
  loading,
}: ImageGalleryLightboxStageProps) {
  if (loading) {
    return (
      <div className={imageLightboxStyles.loading}>
        <Skeleton className={imageLightboxStyles.skeleton} />
      </div>
    );
  }
  if (current?.kind === "video") {
    return (
      <video
        key={current.url}
        src={current.url}
        className={imageLightboxStyles.video}
        controls
        autoPlay
        playsInline
      />
    );
  }
  return (
    <div className={imageLightboxStyles.imageWrapper}>
      <MediaImage
        src={current?.url}
        alt={current?.alt ?? productName}
        unavailableLabel={LABELS.imageNotAvailable}
        sizes={IMAGE_GALLERY_LIGHTBOX_SIZES}
        quality={IMAGE_GALLERY_LIGHTBOX_QUALITY}
        unoptimized={current?.unoptimized}
        draggable={false}
        imageClassName={imageLightboxStyles.imageFit}
      />
    </div>
  );
}
