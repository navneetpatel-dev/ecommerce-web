"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PasswordRequirementsHint } from "./PasswordRequirementsHint.component";

interface PasswordWithRequirementsProps {
  value?: string;
  children: ReactNode;
}

/**
 * Wraps a password input and reveals the live requirements checklist only while
 * focus stays inside the field wrapper (including its show/hide toggle).
 */
export function PasswordWithRequirements({
  value = "",
  children,
}: PasswordWithRequirementsProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const handleFocusIn = () => setOpen(true);
    const handleFocusOut = (event: FocusEvent) => {
      if (!node.contains(event.relatedTarget as Node | null)) {
        setOpen(false);
      }
    };

    node.addEventListener("focusin", handleFocusIn);
    node.addEventListener("focusout", handleFocusOut);
    return () => {
      node.removeEventListener("focusin", handleFocusIn);
      node.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  return (
    <div ref={containerRef}>
      {children}
      <PasswordRequirementsHint value={value} open={open} />
    </div>
  );
}
