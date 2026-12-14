import { LABELS } from "@/shared/constants/labels";
import { MoneyAmount } from "@/shared/components/display/MoneyAmount.component";
import { CashbackCouponNotice } from "@/shared/components/notices/CashbackCouponNotice.component";
import { OrderTaxShippingBreakdown } from "@/shared/components/orders/OrderTaxShippingBreakdown.component";
import {
  CURRENCY_SYMBOL,
  formatInr,
} from "@/shared/utils/formatting/orderFormat";
import { cashbackCouponCode } from "@/shared/utils/pricing/cashbackCouponCode";
import type { CheckoutQuote } from "@/shared/api/types";
import type { useOrderSummaryPanel } from "../../../hooks/page-view/useOrderSummaryPanel.hook";
import type {
  CartCashback,
  CartPricingPreview,
} from "../../../types/page-view/orderSummary.types";
import { ORDER_SUMMARY_PANEL_STYLES as styles } from "../../../styles/page-view/orderSummaryPanel.styles";
import { AppliedCouponsSummaryList } from "./AppliedCouponsSummaryList.component";

interface OrderSummaryPriceRowsProps {
  view: ReturnType<typeof useOrderSummaryPanel>;
  quote?: CheckoutQuote | null;
  cashOnDelivery?: boolean;
  amountsUnavailable: boolean;
  estimatedTotal?: number;
  cartPricingPreview?: CartPricingPreview;
  /** The cart coupon's cashback, said here until the quote takes over. */
  cartCashback?: CartCashback;
}

/** Items, coupons, cashback, wallet, shipping and tax: the same rows on cart and checkout. */
export function OrderSummaryPriceRows({
  view,
  quote,
  cashOnDelivery,
  amountsUnavailable,
  estimatedTotal,
  cartPricingPreview,
  cartCashback,
}: OrderSummaryPriceRowsProps) {
  const { orderTotals, walletAmountFormatted } = view;
  // Without a quote there are no named coupon rows, so the saving gets one of its own.
  const cartSavings = quote ? 0 : (cartPricingPreview?.couponSavings ?? 0);

  return (
    <dl className={styles.totalsList}>
      <div className={styles.totalsRow}>
        <dt className={styles.totalsLabel}>{LABELS.itemsInclGst}</dt>
        <dd className={styles.totalsValue}>
          <MoneyAmount
            value={view.summarySubtotal}
            pending={view.summarySubtotalPending}
            unavailable={amountsUnavailable}
          />
        </dd>
      </div>

      <AppliedCouponsSummaryList {...view.couponRows} />
      {cartSavings > 0 ? (
        <div className={styles.couponRow}>
          <dt>{LABELS.couponDiscount}</dt>
          <dd className={styles.couponDiscount}>−{formatInr(cartSavings)}</dd>
        </div>
      ) : null}

      {view.showCashbackNotice ? (
        <CashbackCouponNotice
          payNow={quote?.amountDue ?? estimatedTotal!}
          cashbackAmount={quote?.cashbackAmount ?? 0}
          cashOnDelivery={cashOnDelivery}
          code={cashbackCouponCode(quote?.appliedCoupon)}
          offerName={quote?.cashbackOffer?.name}
          className={styles.cashbackNotice}
        />
      ) : null}
      {!quote && cartCashback ? (
        <CashbackCouponNotice
          {...cartCashback}
          className={styles.cashbackNotice}
        />
      ) : null}

      {view.walletApplied && walletAmountFormatted ? (
        <div className={styles.walletRow}>
          <dt className={styles.walletLabel}>
            {LABELS.walletAppliedAtCheckout}
          </dt>
          <dd className={styles.walletValue}>
            −{CURRENCY_SYMBOL}
            {walletAmountFormatted}
          </dd>
        </div>
      ) : null}

      {orderTotals ? (
        <OrderTaxShippingBreakdown
          shippingTotal={orderTotals.shippingTotal}
          shippingDisplayKey={orderTotals.shippingDisplayKey}
          taxTotal={orderTotals.taxTotal}
          taxLabel={view.taxLabel}
        />
      ) : (
        <OrderTaxShippingBreakdown
          pending={!cartPricingPreview && !amountsUnavailable}
          shippingTotal={cartPricingPreview?.shippingTotal}
          shippingDisplayKey={cartPricingPreview?.shippingDisplayKey}
          taxTotal={cartPricingPreview?.taxTotal}
        />
      )}
    </dl>
  );
}
