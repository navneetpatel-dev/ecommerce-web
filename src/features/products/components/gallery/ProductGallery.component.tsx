"use client";

import { useState } from "react";
import { ImageGalleryContainer } from "@/shared/containers/media/ImageGalleryContainer.container";
import type { ProductDetail, ProductVariant } from "@/shared/api/types";

interface ProductGalleryProps {
  product: ProductDetail;
  resolvedVariant: ProductVariant | null;
  selectedImage: number;
  onSelect: (index: number) => void;
}

export function ProductGallery({
  product,
  resolvedVariant,
  selectedImage,
  onSelect,
}: ProductGalleryProps) {
  const variantId = resolvedVariant?.id ?? null;
  const [lastVariantId, setLastVariantId] = useState<string | null>(variantId);
  const [resetToFirst, setResetToFirst] = useState(false);

  if (variantId !== lastVariantId) {
    setLastVariantId(variantId);
    setResetToFirst(true);
  }

  const allImages = product.images ?? [];
  const variantImages = variantId
    ? allImages.filter((image) => image.variantId === variantId)
    : [];
  const generalImages = allImages.filter((image) => !image.variantId);
  // Show the selected variant's own images first so switching variants immediately updates the hero photo.
  const galleryImages = [...variantImages, ...generalImages];

  const activeIndex = resetToFirst ? 0 : selectedImage;
  const selectedGalleryIndex =
    galleryImages.length === 0
      ? 0
      : Math.min(activeIndex, galleryImages.length - 1);

  const handleSelect = (index: number) => {
    setResetToFirst(false);
    onSelect(index);
  };

  return (
    <ImageGalleryContainer
      mainImageUrl={galleryImages[0]?.url || product.imageUrl}
      images={galleryImages}
      selectedIndex={selectedGalleryIndex}
      onSelect={handleSelect}
      productName={product.name}
    />
  );
}
