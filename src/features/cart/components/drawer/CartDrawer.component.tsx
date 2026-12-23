"use client";

import { IconCloseButton } from "@/shared/components/ui/icon-close-button";
import { useRef } from "react";
import { ShoppingBag } from "lucide-react";
import { LABELS } from "@/shared/constants/labels";
import { motion, AnimatePresence } from "motion/react";
import { EmptyState } from "@/shared/components/display/EmptyState.component";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { useDismissDrag } from "@/shared/hooks/ui/useDismissDrag.hook";
import {
  BACKDROP_TRANSITION,
  DRAWER_TRANSITION,
} from "@/shared/constants/motion/overlayMotion";
import { useModalOverlay } from "@/shared/hooks/ui/useModalOverlay.hook";
import { CartDrawerSummary } from "./CartDrawerSummary.component";
import { CartDrawerVendorGroupsList } from "./CartDrawerVendorGroupsList.component";
import { ClearCartAction } from "../page/CartPageView/ClearCartAction.component";
import type { CartItem } from "@/shared/api/types";
import { cartDrawerStyles as styles } from "../../styles/drawer/cartDrawer.styles";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  isLoading?: boolean;
  hasItems: boolean;
  groupedByVendor: Record<string, CartItem[]>;
  total: number | undefined;
  totalIsEstimated?: boolean;
  pendingLineTotals?: boolean;
  totalsFetching?: boolean;
  isCartMutating?: boolean;
  mutationError?: string | null;
  onDismissMutationError?: () => void;
  /** Cart request failed — amounts are missing for good, not mid-refresh. */
  amountsUnavailable?: boolean;
  onRetryAmounts?: () => void;
  pricingPreview?: {
    merchandiseSubtotal: number;
    taxTotal: number;
    shippingTotal: number;
    shippingDisplayKey: "FREE" | "PAID";
    itemsTotal?: number;
    /** What coupons take off the items, GST included. */
    couponSavings?: number;
  };
  hasUnavailableItems?: boolean;
  onContinueShopping: () => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  isClearing?: boolean;
}

export function CartDrawer({
  isOpen,
  onClose,
  isLoading,
  hasItems,
  groupedByVendor,
  total,
  totalIsEstimated = false,
  pendingLineTotals = false,
  totalsFetching = false,
  isCartMutating = false,
  mutationError = null,
  onDismissMutationError,
  amountsUnavailable = false,
  onRetryAmounts,
  pricingPreview,
  hasUnavailableItems,
  onContinueShopping,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  isClearing = false,
}: CartDrawerProps) {
  const panelRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useModalOverlay({
    open: isOpen,
    onClose,
    panelRef,
    /* Land on Close, not the first focusable — that is the Clear cart action. */
    initialFocusRef: closeButtonRef,
  });

  const drag = useDismissDrag({ edge: "right", onClose });

  const clearCartActionElement = hasItems ? (
    <ClearCartAction
      onClear={onClearCart}
      isClearing={isClearing}
      disabled={isCartMutating && !isClearing}
    />
  ) : null;

  let bodyContent;
  if (isLoading) {
    bodyContent = (
      <div className={styles.skeletonContainer}>
        <Skeleton className={styles.skeletonItem} />
        <Skeleton className={styles.skeletonItem} />
        <Skeleton className={styles.skeletonItem} />
      </div>
    );
  } else if (!hasItems) {
    bodyContent = (
      <EmptyState
        heading={LABELS.cartEmptyHeading}
        message={LABELS.cartEmptyMessage}
        icon={ShoppingBag}
        actionLabel={LABELS.continueShopping}
        onAction={onContinueShopping}
      />
    );
  } else {
    bodyContent = (
      <CartDrawerVendorGroupsList
        groupedByVendor={groupedByVendor}
        amountsUnavailable={amountsUnavailable}
        disabled={isCartMutating}
        onUpdateQuantity={onUpdateQuantity}
        onRemoveItem={onRemoveItem}
      />
    );
  }

  const summaryElement = hasItems ? (
    <CartDrawerSummary
      pricingPreview={pricingPreview}
      total={total}
      totalIsEstimated={totalIsEstimated}
      pendingLineTotals={pendingLineTotals}
      totalsFetching={totalsFetching}
      isCartMutating={isCartMutating}
      mutationError={mutationError}
      onDismissMutationError={onDismissMutationError}
      amountsUnavailable={amountsUnavailable}
      onRetryAmounts={onRetryAmounts}
      hasUnavailableItems={hasUnavailableItems}
      onClose={onClose}
    />
  ) : null;

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="cart-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, pointerEvents: "auto" }}
          exit={{ opacity: 0, pointerEvents: "none" }}
          transition={BACKDROP_TRANSITION}
          aria-hidden
          className={styles.backdrop}
          onClick={onClose}
        />
      ) : null}
      {isOpen ? (
        <motion.aside
          key="cart-drawer-panel"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={LABELS.yourCart}
          initial={{ x: "100%" }}
          animate={{ x: 0, pointerEvents: "auto" }}
          exit={{ x: "100%", pointerEvents: "none" }}
          transition={DRAWER_TRANSITION}
          style={{ x: drag.offset }}
          {...drag.panelProps}
          className={styles.drawer}
        >
          <div className={styles.header}>
            <h2 className={styles.title}>{LABELS.yourCart}</h2>
            <div className={styles.headerActions}>
              {clearCartActionElement}
              <IconCloseButton
                ref={closeButtonRef}
                variant="dialog"
                label={LABELS.closeCart}
                onClick={onClose}
              />
            </div>
          </div>

          <div data-dialog-section-container className={styles.scrollArea}>
            {bodyContent}
          </div>

          {summaryElement}
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
