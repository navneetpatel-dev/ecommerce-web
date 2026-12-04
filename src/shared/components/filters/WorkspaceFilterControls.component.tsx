"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { BottomSheet } from "@/shared/containers/dialogs";
import { LABELS } from "@/shared/constants/labels";
import { useMediaQuery } from "@/shared/hooks/responsive/use-media-query.hook";
import {
  useWorkspaceFilterDrawer,
  useWorkspaceFilterToolbar,
} from "@/shared/hooks/filters/useWorkspaceFilterDrawer.hook";
import { workspaceFilterControlsStyles as styles } from "@/shared/styles/filters/workspaceFilterControls.styles";
import { cn } from "@/shared/utils/dom/cn";

export type WorkspaceFilterDrawerState = ReturnType<
  typeof useWorkspaceFilterDrawer
>;

interface WorkspaceFilterToolbarProps {
  id: string;
  drawer: WorkspaceFilterDrawerState;
  activeFilterCount: number;
  onClear?: () => void;
  className?: string;
}

export function WorkspaceFilterToolbar({
  id,
  drawer,
  activeFilterCount,
  onClear,
  className,
}: WorkspaceFilterToolbarProps) {
  const desktop = useMediaQuery("(min-width: 48rem)");
  const { toggleRef, handleClear } = useWorkspaceFilterToolbar(onClear);

  const toggle = (
    <Button
      key="filters"
      ref={toggleRef}
      type="button"
      variant="outline"
      size="sm"
      className={styles.toggle}
      aria-label={LABELS.filters}
      aria-description={
        activeFilterCount
          ? `${activeFilterCount} ${activeFilterCount === 1 ? LABELS.analyticsOneActiveFilter : LABELS.analyticsActiveFilters}`
          : undefined
      }
      aria-haspopup={desktop ? undefined : "dialog"}
      aria-expanded={drawer.isOpen}
      aria-controls={desktop && drawer.isOpen ? `${id}-filters` : undefined}
      onClick={drawer.toggle}
    >
      <SlidersHorizontal className={styles.toggleIcon} aria-hidden />
      {LABELS.filters}
      {activeFilterCount > 0 && (
        <span className={styles.filterCount} aria-hidden>
          {activeFilterCount}
        </span>
      )}
    </Button>
  );
  const clear = activeFilterCount > 0 && onClear && (
    <Button
      key="clear"
      type="button"
      variant="ghost"
      size="sm"
      className={styles.clear}
      onClick={handleClear}
    >
      <RotateCcw className={styles.clearIcon} aria-hidden />
      {LABELS.analyticsFiltersClear}
    </Button>
  );

  return (
    <div className={cn(styles.toolbar, className)}>
      {desktop ? [clear, toggle] : [toggle, clear]}
    </div>
  );
}

interface WorkspaceFilterPanelProps {
  id: string;
  drawer: WorkspaceFilterDrawerState;
  children: ReactNode;
  mobileChildren?: ReactNode;
  mobileFooter?: ReactNode;
}

export function WorkspaceFilterPanel({
  id,
  drawer,
  children,
  mobileChildren = children,
  mobileFooter,
}: WorkspaceFilterPanelProps) {
  const desktop = useMediaQuery("(min-width: 48rem)");
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.24;

  return (
    <>
      <AnimatePresence initial={false}>
        {desktop && drawer.isOpen && (
          <motion.section
            id={`${id}-filters`}
            aria-label={LABELS.filters}
            className={styles.desktopTransition}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration, ease: "easeInOut" }}
          >
            <div className={styles.desktopPanel}>{children}</div>
          </motion.section>
        )}
      </AnimatePresence>
      <BottomSheet
        open={drawer.isOpen && !desktop}
        onClose={drawer.close}
        title={LABELS.filters}
        footer={
          mobileFooter ?? (
            <Button
              type="button"
              className={styles.sheetDone}
              onClick={drawer.close}
            >
              {LABELS.done}
            </Button>
          )
        }
      >
        {mobileChildren}
      </BottomSheet>
    </>
  );
}
