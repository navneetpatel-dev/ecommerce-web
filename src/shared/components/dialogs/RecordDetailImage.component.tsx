"use client";

import { ImageViewerTrigger } from "@/shared/components/ImageGallery/ImageViewerTrigger.component";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
import { isPdfUrl } from "@/shared/utils/file-upload/utils";
import { LABELS } from "@/shared/constants/labels";
import { extractMediaItems } from "@/shared/utils/media/imageField";
import { recordDetailImageStyles } from "../../styles/dialogs/dialogComponents.styles";

interface RecordDetailImageProps {
  value: unknown;
  alt: string;
  fieldKey?: string;
}

/** Adaptive detail-view media preview: wide banner for single banner/hero images, responsive square grid for multi-image arrays. */
export function RecordDetailImage({
  value,
  alt,
  fieldKey = "",
}: RecordDetailImageProps) {
  const items = extractMediaItems(value);
  const viewerItems = items.flatMap((item, index) =>
    isPdfUrl(item.url) ? [] : [{ ...item, id: String(index) }],
  );

  if (items.length === 0) {
    return <span className={recordDetailImageStyles.dash}>—</span>;
  }

  const isBanner =
    items.length === 1 &&
    items[0].kind === "image" &&
    !isPdfUrl(items[0].url) &&
    (fieldKey.toLowerCase().includes("banner") ||
      fieldKey.toLowerCase().includes("cover"));

  if (isBanner) {
    return (
      <div className={recordDetailImageStyles.singleBannerContainer}>
        <ImageViewerTrigger
          items={viewerItems}
          title={alt}
          className={recordDetailImageStyles.singleBannerLink}
        >
          <div className={recordDetailImageStyles.singleBannerThumb}>
            <MediaImage
              src={items[0].url}
              alt={alt}
              unavailableLabel={LABELS.imageNotAvailable}
              sizes="(max-width: 768px) 100vw, 720px"
              imageClassName={recordDetailImageStyles.image}
            />
          </div>
        </ImageViewerTrigger>
      </div>
    );
  }

  return (
    <div className={recordDetailImageStyles.container}>
      {items.map((item, index) =>
        isPdfUrl(item.url) ? (
          <a
            key={item.url}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={recordDetailImageStyles.link}
          >
            {LABELS.pdfPreview}
          </a>
        ) : item.kind === "video" ? (
          <div key={item.url} className={recordDetailImageStyles.thumb}>
            <video
              src={item.url}
              controls
              preload="metadata"
              playsInline
              className="h-full w-full rounded-sm object-cover bg-media-scrim"
            />
          </div>
        ) : (
          <ImageViewerTrigger
            key={String(index)}
            items={viewerItems}
            index={viewerItems.findIndex(({ id }) => id === String(index))}
            title={alt}
            className={recordDetailImageStyles.link}
          >
            <div className={recordDetailImageStyles.thumb}>
              <MediaImage
                src={item.url}
                alt={alt}
                unavailableLabel={LABELS.imageNotAvailable}
                sizes="(max-width: 640px) 140px, 160px"
                imageClassName={recordDetailImageStyles.image}
              />
            </div>
          </ImageViewerTrigger>
        ),
      )}
    </div>
  );
}
