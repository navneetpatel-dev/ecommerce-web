import { useCallback, useState } from "react";

export function useViewDetailsState() {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  return { open, setOpen, show };
}
