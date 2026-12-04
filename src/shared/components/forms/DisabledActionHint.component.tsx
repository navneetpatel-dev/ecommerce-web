"use client";

import type { ReactNode } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/shared/components/ui/tooltip";
import { useTouchTooltip } from "@/shared/hooks/ui/useTouchTooltip.hook";
import { cn } from "@/shared/utils/dom/cn";
import { disabledActionHintStyles } from "../../styles/forms/disabledActionHint.styles";

interface DisabledActionHintProps {
  disabled: boolean;
  message: string;
  children: ReactNode;
  className?: string;
  /** Use block layout so disabled menu triggers stay full width inside kebab popovers. */
  block?: boolean;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  tooltipClassName?: string;
  ariaLabel?: string;
}

/**
 * Disabled controls don't receive pointer events, so wrap them to show a hover/focus hint.
 */
export function DisabledActionHint({
  disabled,
  message,
  children,
  className,
  block = false,
  side = "top",
  align,
  tooltipClassName,
  ariaLabel,
}: DisabledActionHintProps) {
  const showHint = disabled && Boolean(message);
  if (!showHint && !className && !block) return <>{children}</>;

  return (
    <DisabledHintTooltip
      disabled={showHint}
      ariaLabel={ariaLabel}
      className={className}
      block={block}
      message={message}
      side={side}
      align={align}
      tooltipClassName={tooltipClassName}
    >
      {children}
    </DisabledHintTooltip>
  );
}

function DisabledHintTooltip({
  disabled,
  ariaLabel,
  children,
  block,
  className,
  message,
  side,
  align,
  tooltipClassName,
}: DisabledActionHintProps) {
  const { open, setOpen, handlePointerDown, handlePointerCancel, handleClick } =
    useTouchTooltip(disabled);

  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip open={open} onOpenChange={disabled ? setOpen : undefined}>
        <TooltipTrigger
          asChild
          onPointerDown={disabled ? handlePointerDown : undefined}
          onPointerCancel={disabled ? handlePointerCancel : undefined}
          onClick={disabled ? handleClick : undefined}
        >
          <span
            className={cn(
              block && disabledActionHintStyles.blockSpan,
              disabled && !block && disabledActionHintStyles.triggerInline,
              disabled && disabledActionHintStyles.cursorNotAllowed,
              className,
            )}
            tabIndex={disabled ? 0 : undefined}
            aria-disabled={disabled || undefined}
            aria-label={disabled ? ariaLabel : undefined}
          >
            {children}
          </span>
        </TooltipTrigger>
        {disabled ? (
          <TooltipContent
            side={side}
            align={align}
            className={cn(
              disabledActionHintStyles.tooltipContent,
              tooltipClassName,
            )}
          >
            {message}
          </TooltipContent>
        ) : null}
      </Tooltip>
    </TooltipProvider>
  );
}
