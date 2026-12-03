"use client";

import { useState } from "react";

export function useReviewMediaGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const handleOpenChange = (open: boolean) => {
    if (!open) setOpenIndex(null);
  };

  return {
    open: openIndex !== null,
    index: openIndex ?? 0,
    handleOpen: setOpenIndex,
    handleOpenChange,
  };
}
