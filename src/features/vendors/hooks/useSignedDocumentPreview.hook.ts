"use client";

import { useRef, useState } from "react";
import type { ImageViewerItem } from "@/shared/types/imageViewer.types";

const imageFile = /\.(?:jpe?g|png|webp|gif|avif)(?:[?#]|$)/i;

export function useSignedDocumentPreview() {
  const [image, setImage] = useState<ImageViewerItem | null>(null);
  const opener = useRef<Element | null>(null);

  const openDocument = (
    id: string,
    signedUrl: string,
    originalUrl: string | null | undefined,
    trigger: Element | null,
  ) => {
    if (!imageFile.test(originalUrl ?? "") && !imageFile.test(signedUrl)) {
      window.open(signedUrl, "_blank", "noopener,noreferrer");
      return;
    }
    opener.current = trigger;
    setImage({ id, url: signedUrl, unoptimized: true });
  };

  const onOpenChange = (open: boolean) => {
    if (!open) setImage(null);
  };

  const restoreFocus = (event: Event) => {
    if (!(opener.current instanceof HTMLElement) || !opener.current.isConnected)
      return;
    event.preventDefault();
    opener.current.focus({ preventScroll: true });
  };

  return { image, openDocument, onOpenChange, restoreFocus };
}
