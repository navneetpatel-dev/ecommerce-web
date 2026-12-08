"use client";

import { useCallback, useState } from "react";
import { LABELS } from "@/shared/constants/labels";

/** Phones start with only the total and the buttons; the rest opens on request. */
export function useCartDrawerDetails() {
  const [expanded, setExpanded] = useState(false);
  const toggle = useCallback(() => setExpanded((current) => !current), []);
  return {
    expanded,
    toggle,
    toggleLabel: expanded ? LABELS.cartDetailsHide : LABELS.cartDetailsShow,
  };
}
