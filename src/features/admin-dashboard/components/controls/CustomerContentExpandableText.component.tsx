"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { cn } from "@/shared/utils/dom/cn";
import { customerContentStyles as styles } from "../../styles/controls/customerContent.styles";

const copy = adminCustomerControlsLabels.moderation;

interface CustomerContentExpandableTextProps {
  text: string;
  className: string;
  maxChars?: number;
  tight?: boolean;
}

/** Wraps long moderation copy cleanly and adds a Read more toggle above maxChars. */
export function CustomerContentExpandableText({
  text,
  className,
  maxChars = 320,
  tight = false,
}: CustomerContentExpandableTextProps) {
  const [expanded, setExpanded] = useState(false);
  const newlineCount = text.split("\n").length - 1;
  const isLong = text.length > maxChars || newlineCount >= (tight ? 3 : 4);

  if (!isLong) {
    return <p className={className}>{text}</p>;
  }

  return (
    <div className={styles.expandWrap}>
      <p
        className={cn(
          className,
          !expanded &&
            (tight ? styles.expandClampedTight : styles.expandClamped),
        )}
      >
        {text}
      </p>
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className={styles.expandButton}
        aria-expanded={expanded}
      >
        <span>{expanded ? copy.showLess : copy.readMore}</span>
        {expanded ? (
          <ChevronUp className={styles.expandIcon} aria-hidden />
        ) : (
          <ChevronDown className={styles.expandIcon} aria-hidden />
        )}
      </button>
    </div>
  );
}
