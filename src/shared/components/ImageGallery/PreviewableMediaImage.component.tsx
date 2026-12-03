import type { ComponentProps } from "react";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import type { ImageViewerItem } from "@/shared/types/imageViewer.types";
import { imageLightboxStyles } from "../../styles/image-gallery/imageLightbox.styles";
import { ImageViewerTrigger } from "./ImageViewerTrigger.component";

type PreviewableMediaImageProps = ComponentProps<typeof MediaImage> & {
  items?: readonly ImageViewerItem[];
  index?: number;
};

/** Image preview inside an existing positioned, non-interactive thumbnail frame. */
export function PreviewableMediaImage({
  items,
  index,
  ...image
}: PreviewableMediaImageProps) {
  return (
    <ImageViewerTrigger
      src={image.src}
      items={items}
      index={index}
      title={image.alt || undefined}
      className={imageLightboxStyles.fillTrigger}
    >
      <MediaImage {...image} />
    </ImageViewerTrigger>
  );
}
