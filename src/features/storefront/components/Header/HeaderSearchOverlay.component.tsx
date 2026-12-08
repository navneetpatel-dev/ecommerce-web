"use client";

import { AnimatePresence, motion } from "motion/react";
import { SearchBarContainer } from "@/features/search";
import { useHeaderSearch } from "../../hooks/header/useHeaderSearch.hook";
import { headerSearchOverlayStyles as styles } from "../../styles/header/headerSearchOverlay.styles";

interface HeaderSearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const TRANSITION = { duration: 0.2, ease: [0.2, 0, 0, 1] as const };

/**
 * Phones: the search box takes the header's place, with the desktop's suggestions. A tap
 * outside (or Escape) closes it. It moves only vertically: a sideways slide would widen
 * the page while it runs.
 */
export function HeaderSearchOverlay({
  open,
  onClose,
}: HeaderSearchOverlayProps) {
  const { containerRef, handleKeyDown } = useHeaderSearch(open, onClose);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="header-search-backdrop"
          aria-hidden
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={TRANSITION}
          onClick={onClose}
        />
      ) : null}
      {open ? (
        <motion.div
          key="header-search-bar"
          ref={containerRef}
          role="search"
          className={styles.bar}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={TRANSITION}
          onKeyDown={handleKeyDown}
        >
          <div className={styles.field}>
            <SearchBarContainer flush onAfterSubmit={onClose} />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
