"use client";

import type { CSSProperties, ReactNode } from "react";
import { LABELS } from "@/shared/constants/labels";
import { useTableScrollbar } from "@/shared/hooks/scroll/useTableScrollbar.hook";
import { cn } from "@/shared/utils/dom/cn";
import { tableScrollShellStyles as styles } from "../../styles/data-table/dataTable.styles";

interface TableScrollShellProps {
  children: ReactNode;
  className?: string;
  /** When true, the table and its scrollbar are hidden below lg. */
  desktopOnly?: boolean;
}

/** A single horizontal scrollport keeps the Actions column pinned. */
export function TableScrollShell({
  children,
  className,
  desktopOnly = false,
}: TableScrollShellProps) {
  const {
    scrollId,
    attachScrollport,
    attachScrollbar,
    onScrollbarChange,
    maxScroll,
    thumbWidth,
  } = useTableScrollbar();
  const showScrollbar = maxScroll > 0;

  const scrollport = (
    <div
      id={scrollId}
      ref={attachScrollport}
      role="region"
      aria-label={LABELS.scrollableTable}
      tabIndex={0}
      className={cn(
        styles.viewport,
        styles.focus,
        showScrollbar && styles.withScrollbar,
        className,
      )}
    >
      {children}
    </div>
  );

  return (
    <div className={cn(styles.group, desktopOnly && styles.desktopOnly)}>
      {showScrollbar && (
        <div className={styles.scrollbarRail}>
          <input
            ref={attachScrollbar}
            type="range"
            min={0}
            max={maxScroll}
            step="any"
            defaultValue={0}
            className={styles.scrollbar}
            style={
              {
                "--table-scroll-thumb-width": thumbWidth,
              } as CSSProperties
            }
            aria-label={LABELS.tableHorizontalScrollbar}
            aria-controls={scrollId}
            onChange={onScrollbarChange}
          />
        </div>
      )}
      {scrollport}
    </div>
  );
}
