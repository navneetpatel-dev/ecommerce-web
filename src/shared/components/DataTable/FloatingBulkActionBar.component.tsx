"use client";

import type { ReactNode } from "react";
import { CheckSquare, X } from "lucide-react";
import { useMobileRailHeight } from "@/shared/hooks/ui/useMobileRailHeight.hook";
import { floatingBulkActionBarStyles as styles } from "@/shared/styles/data-table/floatingBulkActionBar.styles";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/utils/dom/cn";

export interface FloatingBulkActionBarProps {
  selectedCount: number;
  totalCount?: number;
  onClearSelection: () => void;
  children?: ReactNode;
  className?: string;
  itemLabel?: string;
}

export function FloatingBulkActionBar({
  selectedCount,
  totalCount,
  onClearSelection,
  children,
  className,
  itemLabel = "selected",
}: FloatingBulkActionBarProps) {
  const railRef = useMobileRailHeight("bulk-action");

  if (selectedCount <= 0) return null;

  return (
    <>
      <div aria-hidden className={styles.spacer} />
      <div className={styles.position}>
        <aside
          ref={railRef}
          role="region"
          aria-label="Bulk actions"
          aria-live="polite"
          className={cn(styles.panel, className)}
        >
          <div className={styles.summary}>
            <div className={styles.selection}>
              <span className={styles.selectionIcon}>
                <CheckSquare className={styles.icon} aria-hidden />
              </span>
              <p className={styles.count}>
                <span className={styles.countValue}>{selectedCount}</span>
                {totalCount != null ? (
                  <span className={styles.countLabel}> of {totalCount}</span>
                ) : null}{" "}
                <span className={styles.countLabel}>{itemLabel}</span>
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={onClearSelection}
              className={styles.clear}
              aria-label="Clear selection"
            >
              <X className={styles.clearIcon} aria-hidden />
              <span>Clear</span>
            </Button>
          </div>

          <div className={styles.actions}>{children}</div>
        </aside>
      </div>
    </>
  );
}
