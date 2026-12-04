import { useRef, useState, type MouseEvent, type PointerEvent } from "react";

/** Add tap support to a tooltip on a non-interactive trigger. */
export function useTouchTooltip(enabled = true) {
  const [open, setOpen] = useState(false);
  const tapNextOpen = useRef<boolean | null>(null);

  if (!enabled && open) setOpen(false);

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    tapNextOpen.current = event.pointerType === "touch" ? !open : null;
  }

  function handlePointerCancel() {
    tapNextOpen.current = null;
  }

  function handleClick(event: MouseEvent<HTMLElement>) {
    const nextOpen = tapNextOpen.current;
    tapNextOpen.current = null;
    if (nextOpen === null) return;

    event.preventDefault();
    event.stopPropagation();
    setOpen(nextOpen);
  }

  return { open, setOpen, handlePointerDown, handlePointerCancel, handleClick };
}
