"use client";

import { useState } from "react";

/**
 * Newer / Older over a list the API reads by cursor: the cursors already passed are kept, so
 * going back needs no page numbers.
 */
export function useCursorPager() {
  const [trail, setTrail] = useState<(string | null)[]>([null]);
  return {
    page: trail.length,
    cursor: trail[trail.length - 1] ?? null,
    goNext: (nextCursor: string | null | undefined) => {
      if (nextCursor) setTrail((current) => [...current, nextCursor]);
    },
    goPrevious: () =>
      setTrail((current) =>
        current.length > 1 ? current.slice(0, -1) : current,
      ),
    reset: () => setTrail([null]),
  };
}
