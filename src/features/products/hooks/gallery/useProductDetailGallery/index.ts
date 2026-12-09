"use client";

import { useEffect, useRef, useState } from "react";

export function useProductDetailGallery(resolvedVariantId: string | null) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [galleryVariantId, setGalleryVariantId] = useState<string | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const addSectionRef = useRef<HTMLDivElement>(null);

  if (galleryVariantId !== resolvedVariantId) {
    setGalleryVariantId(resolvedVariantId);
    setSelectedImage(0);
  }

  useEffect(() => {
    const handleScroll = () => {
      if (!addSectionRef.current) return;
      const rect = addSectionRef.current.getBoundingClientRect();
      setShowStickyBar(rect.bottom < 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return {
    selectedImage,
    setSelectedImage,
    showStickyBar,
    addSectionRef,
  };
}
