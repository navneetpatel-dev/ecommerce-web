"use client";

import { TextTooltip } from "./TextTooltip.component";
import { TABLE_CELL_MAX_CHARS } from "@/shared/constants/table/table";
import { cn } from "@/shared/utils/dom/cn";
import { truncateText } from "@/shared/utils/formatting/truncateText";
import { truncatedTextStyles } from "../../styles/display/displayComponents.styles";

interface TruncatedTextProps {
  children: string | number;
  maxChars?: number;
  className?: string;
}

/** Show limited characters in-cell; reveal the full value on hover or focus. */
export function TruncatedText({
  children,
  maxChars = TABLE_CELL_MAX_CHARS,
  className,
}: TruncatedTextProps) {
  const { text, truncated, full } = truncateText(String(children), maxChars);

  if (!truncated) {
    return (
      <span className={cn(truncatedTextStyles.span, className)}>{text}</span>
    );
  }

  return (
    <TextTooltip
      message={full}
      className={cn(truncatedTextStyles.tooltipSpan, className)}
      tooltipClassName={truncatedTextStyles.tooltipContent}
    >
      {text}
    </TextTooltip>
  );
}
