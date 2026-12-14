import type { ReactNode } from "react";
import { TextEyebrow } from "@/shared/components/display/TextEyebrow.component";
import { MoneyAmount } from "@/shared/components/display/MoneyAmount.component";
import type { CartItem, CheckoutQuote } from "@/shared/api/types";
import { CartSummaryOffers } from "@/features/cart";
import { OrderSummaryFinalTotal } from "./OrderSummaryFinalTotal.component";
import { OrderSummaryItemsList } from "./OrderSummaryItemsList.component";
import { OrderSummaryPriceRows } from "./OrderSummaryPriceRows.component";
import { useOrderSummaryPanel } from "../../../hooks/page-view/useOrderSummaryPanel.hook";
import type {
  CartCashback,
  CartPricingPreview,
} from "../../../types/page-view/orderSummary.types";
import { ORDER_SUMMARY_PANEL_STYLES as styles } from "../../../styles/page-view/orderSummaryPanel.styles";

export interface OrderSummaryPanelProps {
  groupedByVendor: Record<string, CartItem[]>;
  subtotal?: number;
  subtotalPending?: boolean;
  /** Cart request failed — amounts are missing for good, not mid-refresh. */
  amountsUnavailable?: boolean;
  onRetryAmounts?: () => void;
  estimatedTotal?: number;
  estimatedTotalPending?: boolean;
  quote?: CheckoutQuote | null;
  cashOnDelivery?: boolean;
  cartPricingPreview?: CartPricingPreview;
  cartCashback?: CartCashback;
  title?: string;
  headerExtra?: ReactNode;
  /** Off on the cart page, which lists the items beside the summary. */
  showItems?: boolean;
  /** What follows the total (the cart's Checkout button). */
  actions?: ReactNode;
  offers?: ReactNode;
}

/** The order summary of both the cart page and checkout, so they cannot drift apart. */
export function OrderSummaryPanel({
  groupedByVendor,
  subtotal,
  subtotalPending = false,
  amountsUnavailable = false,
  onRetryAmounts,
  estimatedTotal,
  estimatedTotalPending = false,
  quote,
  cashOnDelivery,
  cartPricingPreview,
  cartCashback,
  title = "Your bag",
  headerExtra,
  showItems = true,
  actions,
  offers = <CartSummaryOffers />,
}: OrderSummaryPanelProps) {
  const view = useOrderSummaryPanel({
    groupedByVendor,
    subtotal,
    subtotalPending,
    estimatedTotal,
    estimatedTotalPending,
    quote,
  });

  return (
    <div className={styles.root}>
      <div aria-hidden className={styles.accentBorder} />

      <div className={styles.header}>
        <p className={styles.itemCountText}>
          {view.itemCountText}
          <span className={styles.dotSeparator}>·</span>
          <span className={styles.headerTotal}>
            <MoneyAmount
              value={view.displayTotal}
              pending={view.displayTotalPending}
              unavailable={amountsUnavailable}
            />
          </span>
        </p>
        <TextEyebrow className={styles.eyebrow}>Order summary</TextEyebrow>
        <h2 className={styles.title}>{title}</h2>
        {headerExtra}
      </div>

      {showItems ? (
        <OrderSummaryItemsList
          groupedByVendor={groupedByVendor}
          quote={quote}
          amountsUnavailable={amountsUnavailable}
        />
      ) : null}

      <div className={showItems ? styles.section : styles.rowsOnly}>
        <OrderSummaryPriceRows
          view={view}
          quote={quote}
          cashOnDelivery={cashOnDelivery}
          amountsUnavailable={amountsUnavailable}
          estimatedTotal={estimatedTotal}
          cartPricingPreview={cartPricingPreview}
          cartCashback={cartCashback}
        />
      </div>

      <OrderSummaryFinalTotal
        label={view.totalLabel}
        total={view.displayTotal}
        pending={view.displayTotalPending}
        hint={view.totalHint}
        grandTotalFormatted={
          view.walletApplied ? view.grandTotalFormatted : null
        }
        amountsUnavailable={amountsUnavailable}
        onRetryAmounts={onRetryAmounts}
      />

      {actions ? <div className={styles.actions}>{actions}</div> : null}

      <div className={styles.section}>{offers}</div>
    </div>
  );
}
