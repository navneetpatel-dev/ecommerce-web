"use client";

import { useState } from "react";

/** The first `limit` of a long list until asked for all of it. Without a limit, everything. */
export function useExpandableList<T>(items: T[], limit?: number) {
  const [expanded, setExpanded] = useState(false);
  const collapsible = limit !== undefined && items.length > limit;
  return {
    shown: collapsible && !expanded ? items.slice(0, limit) : items,
    collapsible,
    expanded,
    toggle: () => setExpanded((current) => !current),
  };
}
