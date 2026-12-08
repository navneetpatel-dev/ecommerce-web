"use client";

import { useEffect } from "react";

/**
 * TEMPORARY, for testing themes while developing: Control+T switches light and dark.
 * The app has no theme button. Browsers on Windows and Linux keep Control+T for a new
 * tab, so this only works on a Mac.
 */
export function useThemeShortcut(toggleMode: () => void) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const onlyControl =
        event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey;
      if (!onlyControl || event.code !== "KeyT" || event.repeat) return;
      event.preventDefault();
      toggleMode();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleMode]);
}
