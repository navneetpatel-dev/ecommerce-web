"use client";

import { useCallback } from "react";

type Rail = "purchase" | "compare";

const railHeights: Record<Rail, Map<HTMLElement, number>> = {
  purchase: new Map(),
  compare: new Map(),
};

function publishRailHeight(rail: Rail) {
  const heights = railHeights[rail];
  const root = document.documentElement;
  const property = `--${rail}-rail-height`;

  if (heights.size === 0) {
    root.style.removeProperty(property);
    return;
  }

  root.style.setProperty(property, `${Math.max(...heights.values())}px`);
}

export function useMobileRailHeight(rail: Rail) {
  return useCallback(
    (element: HTMLDivElement | null) => {
      if (!element) return;

      const media = window.matchMedia?.("(width < 48rem)");
      const heights = railHeights[rail];
      const measure = () => {
        const height = media?.matches ? Math.ceil(element.offsetHeight) : 0;
        if (heights.get(element) === height) return;
        heights.set(element, height);
        publishRailHeight(rail);
      };

      const observer =
        typeof ResizeObserver === "undefined"
          ? undefined
          : new ResizeObserver(measure);
      observer?.observe(element);
      media?.addEventListener?.("change", measure);
      measure();

      return () => {
        observer?.disconnect();
        media?.removeEventListener?.("change", measure);
        heights.delete(element);
        publishRailHeight(rail);
      };
    },
    [rail],
  );
}
