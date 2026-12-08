"use client";

import { useState } from "react";

/** The page number of a list that is read a page at a time, with its Newer / Older steps. */
export function usePager() {
  const [page, setPage] = useState(1);
  return {
    page,
    goPrevious: () => setPage((current) => Math.max(1, current - 1)),
    goNext: () => setPage((current) => current + 1),
    /** For a new filter, or a new row that appears on top. */
    reset: () => setPage(1),
    /**
     * Call while rendering with the page count of the data on screen: removing the last row of the
     * last page then steps back instead of showing an empty page. Pass nothing while loading.
     */
    clamp: (totalPages: number | undefined) => {
      if (totalPages && page > totalPages) setPage(totalPages);
    },
  };
}
