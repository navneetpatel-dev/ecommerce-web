"use client";

import type { ReactNode } from "react";
import { ChevronDown, RotateCcw, SlidersHorizontal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/shared/components/ui/button";
import { useIsDesktopBreakpoint } from "../../hooks/ui/useIsDesktopBreakpoint.hook";
import { BottomSheet } from "@/shared/containers/dialogs";
import { responsiveTableFiltersStyles as styles } from "../../styles/filters/responsiveTableFilters.styles";

export interface ResponsiveFiltersPanelProps {
  title?: string;
  activeFilterCount?: number;
  desktopOpen: boolean;
  mobileSheetOpen: boolean;
  onToggleDesktop: () => void;
  onCloseMobileSheet: () => void;
  onClear: () => void;
  /** Optional search bar rendered on the right of the desktop Filters row (`lg+`) and above on `< lg`. */
  searchBar?: ReactNode;
  children: ReactNode;
}

const DESKTOP_DRAWER_ANIMATE = {
  opacity: 1,
  height: "auto",
  transition: {
    height: { duration: 0.22, ease: [0.25, 1, 0.5, 1] },
    opacity: { duration: 0.18, delay: 0.04 },
  },
} as const;

const DESKTOP_DRAWER_EXIT = {
  opacity: 0,
  height: 0,
  transition: {
    height: { duration: 0.18, ease: [0.25, 1, 0.5, 1] },
    opacity: { duration: 0.12 },
  },
} as const;

/**
 * Renders the desktop collapsible "Filters" row (`lg+`) and the mobile /
 * portrait-tablet bottom-to-top animated filter modal (`< lg`).
 */
export function ResponsiveFiltersPanel({
  title = "Filters",
  activeFilterCount = 0,
  desktopOpen,
  mobileSheetOpen,
  onToggleDesktop,
  onCloseMobileSheet,
  onClear,
  searchBar,
  children,
}: ResponsiveFiltersPanelProps) {
  const isDesktop = useIsDesktopBreakpoint();
  const sheetFooter = (
    <>
      {activeFilterCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          onClick={onClear}
          className={styles.sheetFooterClear}
        >
          Clear all
        </Button>
      ) : null}
      <Button
        type="button"
        onClick={onCloseMobileSheet}
        className={styles.sheetFooterDone}
      >
        Done
      </Button>
    </>
  );

  return (
    <>
      {!isDesktop && searchBar ? (
        <div className={styles.mobileSearchWrap}>{searchBar}</div>
      ) : null}

      {isDesktop ? (
        <div className={styles.desktopWrapper}>
          <div className={styles.desktopTriggerRow}>
            <div className={styles.desktopTriggerGroup}>
              <Button
                type="button"
                variant={desktopOpen ? "secondary" : "outline"}
                size="sm"
                onClick={onToggleDesktop}
                aria-expanded={desktopOpen}
                className={styles.desktopToggleButton}
              >
                <SlidersHorizontal
                  className={styles.desktopToggleIcon}
                  aria-hidden
                />
                <span>{desktopOpen ? `Hide ${title}` : title}</span>
                {activeFilterCount > 0 ? (
                  <span className={styles.desktopActiveCountBadge}>
                    {activeFilterCount}
                  </span>
                ) : null}
                <ChevronDown
                  className={styles.desktopChevron(desktopOpen)}
                  aria-hidden
                />
              </Button>

              {activeFilterCount > 0 ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={onClear}
                  className={styles.desktopClearButton}
                >
                  <RotateCcw className={styles.desktopClearIcon} aria-hidden />
                  <span>Clear filters</span>
                </Button>
              ) : null}
            </div>
            {searchBar}
          </div>

          <AnimatePresence initial={false}>
            {desktopOpen ? (
              <motion.div
                key="responsive-desktop-filters-drawer"
                initial={{ opacity: 0, height: 0 }}
                animate={DESKTOP_DRAWER_ANIMATE}
                exit={DESKTOP_DRAWER_EXIT}
                className={styles.desktopPanelShell}
              >
                <div className={styles.desktopPanelBody}>{children}</div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      ) : null}

      <BottomSheet
        open={!isDesktop && mobileSheetOpen}
        onClose={onCloseMobileSheet}
        title={title}
        footer={sheetFooter}
        hideFrom="lg"
      >
        <div className={styles.sheetContentStack}>{children}</div>
      </BottomSheet>
    </>
  );
}
