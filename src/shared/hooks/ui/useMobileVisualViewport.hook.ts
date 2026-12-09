"use client";

import { useEffect } from "react";

export function useMobileVisualViewport() {
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;

    const root = document.documentElement;
    const clear = () => {
      root.style.removeProperty("--visible-viewport-height");
      root.style.removeProperty("--visible-viewport-top");
      root.style.removeProperty("--visible-viewport-bottom");
    };

    const update = () => {
      if (viewport.scale !== 1) {
        clear();
        return;
      }

      const bottomInset = Math.max(
        0,
        root.clientHeight - viewport.offsetTop - viewport.height,
      );
      root.style.setProperty(
        "--visible-viewport-height",
        `${viewport.height}px`,
      );
      root.style.setProperty(
        "--visible-viewport-top",
        `${viewport.offsetTop}px`,
      );
      root.style.setProperty("--visible-viewport-bottom", `${bottomInset}px`);
    };

    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      clear();
    };
  }, []);
}
