"use client";

import { useCallback } from "react";

/** A ref that focuses its element as it appears, for fields a dialog opens for typing. */
export function useFocusOnMount<T extends HTMLElement = HTMLInputElement>() {
  return useCallback((element: T | null) => element?.focus(), []);
}
