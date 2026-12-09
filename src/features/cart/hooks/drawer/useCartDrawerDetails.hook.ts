"use client";

import { useCallback, useId, useState } from "react";
import { LABELS } from "@/shared/constants/labels";

/** Phone viewports reveal the price breakdown on request. */
export function useCartDrawerDetails() {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const toggle = useCallback(() => setExpanded((current) => !current), []);
  return {
    panelId,
    expanded,
    toggle,
    toggleLabel: expanded ? LABELS.cartDetailsHide : LABELS.cartDetailsShow,
  };
}
