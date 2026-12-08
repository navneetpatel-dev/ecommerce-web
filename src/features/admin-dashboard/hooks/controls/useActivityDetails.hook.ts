"use client";

import { useId, useState } from "react";

/** Opens and closes one entry's details. */
export function useActivityDetails() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggle = () => setOpen((current) => !current);
  return { open, panelId, toggle };
}
