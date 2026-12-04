"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
} from "react";

const initialSize = { maxScroll: 0, thumbWidth: "100%" };

/** Measures horizontal overflow and keeps the table and draggable thumb in sync. */
export function useTableScrollbar() {
  const scrollId = useId();
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollbarRef = useRef<HTMLInputElement | null>(null);
  const [size, setSize] = useState(initialSize);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const syncScrollbar = () => {
      const input = scrollbarRef.current;
      if (input && input.valueAsNumber !== el.scrollLeft) {
        input.value = String(el.scrollLeft);
      }
    };
    const measure = () => {
      const { scrollWidth, clientWidth } = el;
      const maxScroll = scrollWidth - clientWidth;
      const next =
        clientWidth > 0 && maxScroll > 1
          ? { maxScroll, thumbWidth: `${(clientWidth / scrollWidth) * 100}%` }
          : initialSize;
      setSize((previous) =>
        previous.maxScroll === next.maxScroll &&
        previous.thumbWidth === next.thumbWidth
          ? previous
          : next,
      );
      syncScrollbar();
    };

    measure();
    el.addEventListener("scroll", syncScrollbar, { passive: true });
    window.addEventListener("resize", measure);
    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(measure);
    observer?.observe(el);
    // Data changes can resize the table without resizing its viewport.
    if (el.firstElementChild) observer?.observe(el.firstElementChild);

    return () => {
      el.removeEventListener("scroll", syncScrollbar);
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, []);

  const attachScrollport = useCallback((element: HTMLDivElement | null) => {
    scrollRef.current = element;
  }, []);
  const attachScrollbar = useCallback((input: HTMLInputElement | null) => {
    scrollbarRef.current = input;
    if (input) input.value = String(scrollRef.current?.scrollLeft ?? 0);
  }, []);
  const onScrollbarChange = (event: ChangeEvent<HTMLInputElement>) => {
    scrollRef.current?.scrollTo({
      left: event.currentTarget.valueAsNumber,
      behavior: "instant",
    });
  };

  return {
    scrollId,
    attachScrollport,
    attachScrollbar,
    onScrollbarChange,
    ...size,
  };
}
