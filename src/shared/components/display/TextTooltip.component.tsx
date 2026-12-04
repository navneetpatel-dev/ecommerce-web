"use client";

import type { ReactNode } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/components/ui/tooltip";
import { useTouchTooltip } from "@/shared/hooks/ui/useTouchTooltip.hook";

interface TextTooltipProps {
  children: ReactNode;
  message: string;
  className?: string;
  tooltipClassName?: string;
}

/** Reveal details for non-interactive text on hover, focus, or tap. */
export function TextTooltip({
  children,
  message,
  className,
  tooltipClassName,
}: TextTooltipProps) {
  const { open, setOpen, handlePointerDown, handlePointerCancel, handleClick } =
    useTouchTooltip();
  return (
    <Tooltip open={open} onOpenChange={setOpen}>
      <TooltipTrigger
        asChild
        onPointerDown={handlePointerDown}
        onPointerCancel={handlePointerCancel}
        onClick={handleClick}
      >
        <span tabIndex={0} className={className}>
          {children}
        </span>
      </TooltipTrigger>
      <TooltipContent side="top" className={tooltipClassName}>
        {message}
      </TooltipContent>
    </Tooltip>
  );
}
