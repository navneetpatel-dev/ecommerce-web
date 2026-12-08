"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SCROLL_STEP = 220;
const EDGE_THRESHOLD = 2;

export function useTabListScroll<T extends HTMLElement>() {
  const listRef = useRef<T | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > EDGE_THRESHOLD);
    setCanScrollRight(maxScroll - el.scrollLeft > EDGE_THRESHOLD);
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    updateScrollState();

    const active = el.querySelector<HTMLElement>('[data-state="active"]');
    if (active && typeof active.scrollIntoView === "function") {
      active.scrollIntoView({
        behavior: "auto",
        block: "nearest",
        inline: "nearest",
      });
    }

    el.addEventListener("scroll", updateScrollState, { passive: true });
    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateScrollState);
      resizeObserver.observe(el);
    }
    let mutationObserver: MutationObserver | undefined;
    if (typeof MutationObserver !== "undefined") {
      mutationObserver = new MutationObserver(() => {
        updateScrollState();
        const nextActive = el.querySelector<HTMLElement>(
          '[data-state="active"]',
        );
        if (nextActive && typeof nextActive.scrollIntoView === "function") {
          nextActive.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "nearest",
          });
        }
      });
      mutationObserver.observe(el, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["data-state"],
      });
    }
    window.addEventListener("resize", updateScrollState);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollLeft = useCallback(() => {
    const el = listRef.current;
    if (!el || typeof el.scrollBy !== "function") return;
    el.scrollBy({ left: -SCROLL_STEP, behavior: "smooth" });
  }, []);

  const scrollRight = useCallback(() => {
    const el = listRef.current;
    if (!el || typeof el.scrollBy !== "function") return;
    el.scrollBy({ left: SCROLL_STEP, behavior: "smooth" });
  }, []);

  return {
    listRef,
    canScrollLeft,
    canScrollRight,
    scrollLeft,
    scrollRight,
  };
}
