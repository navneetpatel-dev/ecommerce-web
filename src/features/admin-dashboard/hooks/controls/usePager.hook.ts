"use client";

import { useState } from "react";

/** The page number of a list that is read a page at a time, with its Newer / Older steps. */
export function usePager() {
  const [page, setPage] = useState(1);
  return {
    page,
    goPrevious: () => setPage((current) => Math.max(1, current - 1)),
    goNext: () => setPage((current) => current + 1),
  };
}
