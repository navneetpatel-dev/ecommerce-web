"use client";

import { useSyncExternalStore } from "react";
import type { ThemeMode } from "@/shared/types/theme.types";

const media = "(prefers-color-scheme: dark)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(media);
  query.addEventListener("change", onChange);
  // Browsers can defer media-query events in background or restored pages.
  document.addEventListener("visibilitychange", onChange);
  window.addEventListener("pageshow", onChange);
  return () => {
    query.removeEventListener("change", onChange);
    document.removeEventListener("visibilitychange", onChange);
    window.removeEventListener("pageshow", onChange);
  };
}

function getMode(): ThemeMode {
  return window.matchMedia(media).matches ? "dark" : "light";
}

const getServerMode = (): ThemeMode => "light";

export function useSystemThemeMode(): ThemeMode {
  return useSyncExternalStore(subscribe, getMode, getServerMode);
}
