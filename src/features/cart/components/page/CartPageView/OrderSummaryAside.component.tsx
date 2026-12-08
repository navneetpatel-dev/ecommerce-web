"use client";

import { OrderSummaryPanel } from "@/features/checkout";
import type {
  AppliedCouponSummary,
  CartItem,
  CheckoutQuote,
  EligibleCoupon,
  InactiveCoupon,
} from "@/shared/api/types";
import type { DeliveryAreaSummary } from "@/shared/utils/delivery/deliveryArea";
import { isDeliveryAreaBlocked } from "@/shared/utils/delivery/deliveryArea";
import { CartCouponSection } from "../../coupons/CartCouponSection.component";
import { CartDeliveryArea } from "./CartDeliveryArea.component";
import { CartCheckoutAction } from "./CartCheckoutAction.component";
import { cartPageViewStyles as styles } from "../../../styles/page/cartPageView.styles";

interface OrderSummaryAsideProps {
  groupedByVendor: Record<string, CartItem[]>;
  subtotal?: number;
  subtotalPending?: boolean;
  /** Cart request failed — amounts are missing for good, not mid-refresh. */
  amountsUnavailable?: boolean;
  onRetryAmounts?: () => void;
  total?: number;
  pendingLineTotals?: boolean;
  pricingPreview?: {
    taxTotal: number;
    shippingTotal: number;
    shippingDisplayKey: "FREE" | "PAID";
    itemsTotal?: number;
    /** What coupons take off the items, GST included. */
    couponSavings?: number;
  };
  /** The quote checkout will open with; absent without a usable saved address. */
  quote?: CheckoutQuote;
  hasUnavailableItems: boolean;
  /** The delivery area this basket was checked against (owned by the cart page hook). */
  deliveryArea?: DeliveryAreaSummary;
  couponInput: string;
  couponMessage: string | null;
  couponError: string | null;
  couponPending: boolean;
  appliedCouponCode: string | null;
  appliedDiscount: number;
  appliedCoupons?: AppliedCouponSummary[];
  inactiveCoupons?: InactiveCoupon[];
  eligibleError?: string | null;
  appliedCashbackAmount?: number;
  payNowGrandTotal?: number;
  appliedCouponType?: string | null;
  /** Each line's category, for the live cashback offers that cover the cart. */
  cashbackCategoryIds?: Array<string | null>;
  eligible: EligibleCoupon[];
  eligibleLoading?: boolean;
  onCouponInputChange: (value: string) => void;
  onApplyCoupon: () => void;
  onRemoveCoupon: (code?: string) => void;
  onApplyEligible: (code: string) => void;
}

export function OrderSummaryAside({
  groupedByVendor,
  subtotal,
  subtotalPending = false,
  amountsUnavailable = false,
  onRetryAmounts,
  total,
  pendingLineTotals = false,
  pricingPreview,
  quote,
  hasUnavailableItems,
  deliveryArea,
  couponInput,
  couponMessage,
  couponError,
  couponPending,
  appliedCouponCode,
  appliedDiscount,
  appliedCoupons = [],
  inactiveCoupons = [],
  eligibleError = null,
  appliedCashbackAmount = 0,
  payNowGrandTotal,
  appliedCouponType,
  cashbackCategoryIds = [],
  eligible,
  eligibleLoading,
  onCouponInputChange,
  onApplyCoupon,
  onRemoveCoupon,
  onApplyEligible,
}: OrderSummaryAsideProps) {
  // While a quantity change is in flight, no amount from before it is shown.
  const pending = pendingLineTotals && !amountsUnavailable;
  const isCashbackCoupon = appliedCouponType === "CASHBACK";
  const cartCashback =
    (appliedCashbackAmount > 0 || isCashbackCoupon) && payNowGrandTotal != null
      ? {
          payNow: payNowGrandTotal,
          cashbackAmount: appliedCashbackAmount,
          code: isCashbackCoupon ? appliedCouponCode : undefined,
        }
      : undefined;

  return (
    <aside className={styles.aside}>
      <OrderSummaryPanel
        title="Ready to checkout"
        headerExtra={<CartDeliveryArea deliveryArea={deliveryArea} />}
        showItems={false}
        groupedByVendor={groupedByVendor}
        subtotal={subtotal}
        subtotalPending={subtotalPending || pending}
        amountsUnavailable={amountsUnavailable}
        onRetryAmounts={onRetryAmounts}
        estimatedTotal={total}
        estimatedTotalPending={pending}
        quote={pending || amountsUnavailable ? undefined : quote}
        cartPricingPreview={pending ? undefined : pricingPreview}
        cartCashback={cartCashback}
        actions={
          <>
            <CartCheckoutAction
              hasUnavailableItems={hasUnavailableItems}
              isDeliveryAreaBlocked={isDeliveryAreaBlocked(deliveryArea)}
            />
            <p className={styles.asideFooterNote}>
              Secure checkout · Easy returns
            </p>
          </>
        }
        offers={
          <CartCouponSection
            couponInput={couponInput}
            couponMessage={couponMessage}
            couponError={couponError}
            couponPending={couponPending}
            appliedCouponCode={appliedCouponCode}
            appliedDiscount={appliedDiscount}
            appliedCoupons={appliedCoupons}
            inactiveCoupons={inactiveCoupons}
            eligibleError={eligibleError}
            appliedCashbackAmount={appliedCashbackAmount}
            payNowGrandTotal={payNowGrandTotal}
            eligible={eligible}
            eligibleLoading={eligibleLoading}
            onCouponInputChange={onCouponInputChange}
            onApplyCoupon={onApplyCoupon}
            onRemoveCoupon={onRemoveCoupon}
            onApplyEligible={onApplyEligible}
            cashbackCategoryIds={cashbackCategoryIds}
          />
        }
      />
    </aside>
  );
}
