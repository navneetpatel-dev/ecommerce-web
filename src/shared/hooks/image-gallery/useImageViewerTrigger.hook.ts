"use client";

import { useRef, useState, type MouseEvent } from "react";

export function useImageViewerTrigger(initialIndex: number) {
  const [open, setOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const opener = useRef<HTMLButtonElement>(null);

  const handleOpen = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    opener.current = event.currentTarget;
    setSelectedIndex(initialIndex);
    setOpen(true);
  };
  const restoreFocus = (event: Event) => {
    if (!opener.current?.isConnected) return;
    event.preventDefault();
    opener.current.focus({ preventScroll: true });
  };

  return {
    open,
    setOpen,
    selectedIndex,
    setSelectedIndex,
    handleOpen,
    restoreFocus,
  };
}
