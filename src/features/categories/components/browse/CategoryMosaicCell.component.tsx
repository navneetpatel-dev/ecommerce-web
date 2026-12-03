import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import type { ImageViewerItem } from "@/shared/types/imageViewer.types";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { categoryCardStyles } from "../../styles/browse/categoryCard.styles";

interface CategoryMosaicCellProps {
  url: string;
  items: readonly ImageViewerItem[];
  index: number;
}

export function CategoryMosaicCell({
  url,
  items,
  index,
}: CategoryMosaicCellProps) {
  return (
    <ImageViewerTrigger
      items={items}
      index={index}
      className={categoryCardStyles.mosaicCell}
    >
      <MediaImage
        src={url}
        alt=""
        sizes="(max-width: 640px) 25vw, (max-width: 1280px) 12vw, 10vw"
        imageClassName={categoryCardStyles.mosaicImage}
      />
    </ImageViewerTrigger>
  );
}
