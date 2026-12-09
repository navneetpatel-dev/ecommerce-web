"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";

/** Focuses the phone search as it opens, closes on Escape and gives focus back. */
export function useHeaderSearch(open: boolean, onClose: () => void) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const trigger = document.activeElement as HTMLElement | null;
    containerRef.current?.querySelector("input")?.focus();
    return () => trigger?.focus();
  }, [open]);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && !event.defaultPrevented) onClose();
  };

  return { containerRef, handleKeyDown };
}
