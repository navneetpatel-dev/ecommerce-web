"use client";

import { useState } from "react";

const STEP = 20;
const MAX = 100;

/** "Show more" paging for an admin list: 20 more at a time, up to 100, only while the server has more. */
export function useShowMore() {
  const [limit, setLimit] = useState(STEP);
  const showMore = () => setLimit((current) => Math.min(current + STEP, MAX));
  const reset = () => setLimit(STEP);
  const hasMore = (total: number) => limit < MAX && total > limit;
  return { limit, showMore, reset, hasMore };
}
