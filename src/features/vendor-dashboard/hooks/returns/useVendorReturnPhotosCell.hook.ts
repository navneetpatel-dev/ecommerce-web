import { useState, type MouseEvent } from "react";
import type { ProductImage } from "@/shared/api/types";
import { useImageViewerTrigger } from "@/shared/hooks/image-gallery/useImageViewerTrigger.hook";
import { returnsApi } from "@/features/returns";

export function useVendorReturnPhotosCell(
  images: ProductImage[] = [],
  returnId?: string,
  photoCount = 0,
) {
  const viewer = useImageViewerTrigger(0);
  const [loadedImages, setLoadedImages] = useState<ProductImage[]>(images);
  const [loading, setLoading] = useState(false);

  const totalCount = images.length > 0 ? images.length : photoCount;
  const isEmpty = totalCount === 0;

  const handleOpen = (event: MouseEvent<HTMLButtonElement>) => {
    viewer.handleOpen(event);
    if (loadedImages.length === 0 && returnId && photoCount > 0) {
      setLoading(true);
      returnsApi
        .get(returnId)
        .then((detail) => {
          const fetched = (detail.photoUrls ?? []).map((url, idx) => ({
            id: `${returnId}-photo-${idx}`,
            url,
            isPrimary: idx === 0,
          }));
          setLoadedImages(fetched);
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  };

  const activeImages = loadedImages.length > 0 ? loadedImages : images;

  return {
    open: viewer.open,
    selectedIndex: viewer.selectedIndex,
    isEmpty,
    loading,
    images: activeImages,
    handleOpen,
    handleOpenChange: viewer.setOpen,
    handleSelect: viewer.setSelectedIndex,
    restoreFocus: viewer.restoreFocus,
  };
}
