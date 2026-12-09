"use client";

import { CartDrawerOffers } from "./CartDrawerOffers.component";
import { CartDrawerCouponNotice } from "./CartDrawerCouponNotice.component";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { Button } from "@/shared/components/ui/button";
import { MoneyAmount } from "@/shared/components/display/MoneyAmount.component";
import { AmountsUnavailableNotice } from "@/shared/components/notices/AmountsUnavailableNotice.component";
import { OrderTaxShippingBreakdown } from "@/shared/components/orders/OrderTaxShippingBreakdown.component";
import { InlineAmountSkeleton } from "@/shared/components/Skeletons/InlineAmountSkeleton.component";
import { ChevronUp } from "lucide-react";
import { useCartDrawerDetails } from "../../hooks/drawer/useCartDrawerDetails.hook";
import { CartSummaryLink } from "./CartSummaryLink.component";
import { CartMutationError } from "./CartMutationError.component";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { cartDrawerStyles as styles } from "../../styles/drawer/cartDrawer.styles";

interface CartDrawerSummaryProps {
  /** Server-computed preview; the drawer only renders the fields it shows. */
  pricingPreview?: {
    merchandiseSubtotal: number;
    taxTotal: number;
    shippingTotal: number;
    shippingDisplayKey: "FREE" | "PAID";
    itemsTotal?: number;
    /** What coupons take off the items, GST included. */
    couponSavings?: number;
  };
  total: number | undefined;
  totalIsEstimated?: boolean;
  pendingLineTotals?: boolean;
  totalsFetching?: boolean;
  isCartMutating?: boolean;
  mutationError?: string | null;
  onDismissMutationError?: () => void;
  amountsUnavailable?: boolean;
  onRetryAmounts?: () => void;
  hasUnavailableItems?: boolean;
  onClose: () => void;
}

/** Drawer footer: server-computed totals plus the checkout call to action. */
export function CartDrawerSummary({
  pricingPreview,
  total,
  pendingLineTotals = false,
  totalsFetching = false,
  isCartMutating = false,
  mutationError = null,
  onDismissMutationError,
  amountsUnavailable = false,
  onRetryAmounts,
  hasUnavailableItems = false,
  onClose,
}: CartDrawerSummaryProps) {
  const details = useCartDrawerDetails();
  const amountsPending = pendingLineTotals && !amountsUnavailable;
  const totalRefreshing = total == null || amountsPending || totalsFetching;
  const dismissMutationError = onDismissMutationError ?? (() => undefined);

  const couponSavings = pricingPreview?.couponSavings ?? 0;
  const couponSavingsElement =
    !amountsPending && couponSavings > 0 ? (
      <div className={styles.subtotalRow}>
        <dt className={styles.subtotalLabel}>{LABELS.couponDiscount}</dt>
        <dd className={styles.subtotalValue}>
          <>−{formatInr(couponSavings)}</>
        </dd>
      </div>
    ) : null;

  const previewElement =
    pricingPreview || amountsPending ? (
      <dl className={styles.pricingList}>
        <div className={styles.subtotalRow}>
          <dt className={styles.subtotalLabel}>{LABELS.itemsInclGst}</dt>
          <dd className={styles.subtotalValue}>
            {amountsPending ? (
              <InlineAmountSkeleton />
            ) : (
              <>
                {formatInr(
                  pricingPreview?.itemsTotal ??
                    pricingPreview?.merchandiseSubtotal,
                )}
              </>
            )}
          </dd>
        </div>
        {couponSavingsElement}
        <OrderTaxShippingBreakdown
          className={styles.taxShippingBreakdown}
          pending={amountsPending}
          shippingTotal={pricingPreview?.shippingTotal}
          shippingDisplayKey={pricingPreview?.shippingDisplayKey}
          taxTotal={pricingPreview?.taxTotal}
        />
      </dl>
    ) : null;

  const unavailableNoticeElement = amountsUnavailable ? (
    <AmountsUnavailableNotice onRetry={onRetryAmounts} />
  ) : null;

  const checkoutActionElement = hasUnavailableItems ? (
    <p className={styles.unavailableWarning}>
      {LABELS.removeUnavailableToCheckout}
    </p>
  ) : (
    <CartSummaryLink
      href={PATHS.checkout}
      label={LABELS.checkout}
      disabled={isCartMutating}
      onClose={onClose}
    />
  );

  return (
    <div className={styles.summaryContainer}>
      <div data-cart-summary-details className={styles.summaryDetails}>
        <CartMutationError
          message={mutationError}
          onDismiss={dismissMutationError}
        />
        <CartDrawerCouponNotice />
        <div id={details.panelId} className={styles.details(details.expanded)}>
          <div className={styles.detailsBody}>{previewElement}</div>
        </div>

        <div className={styles.totalRow}>
          <div className={styles.totalHeading}>
            <span className={styles.totalLabel}>{LABELS.total}</span>
            {previewElement && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className={styles.detailsToggle}
                aria-label={details.toggleLabel}
                aria-expanded={details.expanded}
                aria-controls={details.panelId}
                onClick={details.toggle}
              >
                <ChevronUp aria-hidden />
              </Button>
            )}
          </div>
          <span className={styles.totalValue}>
            <MoneyAmount
              value={total}
              pending={totalRefreshing}
              unavailable={amountsUnavailable}
              fallbackClassName={styles.totalFallback}
            />
          </span>
        </div>
        <CartDrawerOffers />
      </div>

      <div className={styles.summaryActions}>
        {unavailableNoticeElement}
        {checkoutActionElement}

        <CartSummaryLink
          href={PATHS.cart}
          label={LABELS.viewFullCart}
          disabled={isCartMutating}
          onClose={onClose}
          variant="outline"
        />
      </div>
    </div>
  );
}
