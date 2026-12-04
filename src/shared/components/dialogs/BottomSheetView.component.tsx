"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IconCloseButton } from "@/shared/components/ui/icon-close-button";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/utils/dom/cn";
import { useModalOverlay } from "@/shared/hooks/ui/useModalOverlay.hook";
import { bottomSheetViewStyles } from "../../styles/dialogs/dialogComponents.styles";

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  /** Visible heading — also the dialog's accessible name, so pass one. */
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  toolbar?: React.ReactNode;
  /** Hide the overlay from this breakpoint upward. Defaults to `md`. */
  hideFrom?: "md" | "lg" | "xl";
}

const BACKDROP_TRANSITION = { duration: 0.22, ease: "easeOut" } as const;
const SHEET_TRANSITION = {
  duration: 0.3,
  ease: [0.22, 1, 0.36, 1],
} as const;

export function BottomSheetView({
  open,
  onClose,
  title,
  children,
  footer,
  toolbar,
  hideFrom = "md",
}: BottomSheetProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useModalOverlay({ open, onClose, panelRef, lockScroll: false });

  return (
    <AnimatePresence>
      {open ? (
        <div
          key="bottom-sheet-root"
          className={cn(
            bottomSheetViewStyles.base,
            hideFrom === "md" && bottomSheetViewStyles.hideMd,
            hideFrom === "lg" && bottomSheetViewStyles.hideLg,
            hideFrom === "xl" && bottomSheetViewStyles.hideXl,
          )}
        >
          {/* Hidden, untabbable close target — see OVERLAY_BACKDROP. */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={BACKDROP_TRANSITION}
            className="fixed inset-0"
          >
            <Button
              type="button"
              variant="ghost"
              tabIndex={-1}
              aria-hidden
              onClick={onClose}
              className={bottomSheetViewStyles.backdrop}
            />
          </motion.div>
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={SHEET_TRANSITION}
            className={bottomSheetViewStyles.sheet}
            style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
          >
            <div className={bottomSheetViewStyles.handleWrap}>
              <div className={bottomSheetViewStyles.handle} />
            </div>
            <div className={bottomSheetViewStyles.header}>
              {title && (
                <h2 className={bottomSheetViewStyles.title}>{title}</h2>
              )}
              <IconCloseButton
                variant="dialog"
                className={bottomSheetViewStyles.closeButton}
                onClick={onClose}
              />
            </div>
            {toolbar}
            <div
              data-dialog-section-container
              className={bottomSheetViewStyles.content}
            >
              {children}
            </div>
            {footer ? (
              <div className={bottomSheetViewStyles.footer}>{footer}</div>
            ) : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
