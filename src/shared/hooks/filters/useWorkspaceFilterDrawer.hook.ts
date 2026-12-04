"use client";

import { useCallback, useRef, useState } from "react";

export function useWorkspaceFilterDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const toggle = useCallback(() => setIsOpen((current) => !current), []);
  return { isOpen, open, close, toggle };
}

export function useWorkspaceFilterToolbar(onClear?: () => void) {
  const toggleRef = useRef<HTMLButtonElement>(null);

  const handleClear = () => {
    onClear?.();
    toggleRef.current?.focus();
  };

  return { toggleRef, handleClear };
}
