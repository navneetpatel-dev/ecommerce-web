import type { ShippingMethod } from "@/shared/constants/statuses";
import type { VendorInfo } from "./vendor.types";
import type { OrderItem } from "./order.types";

/** Razorpay checkout signature payload — shared by order, wallet, and gift-card verify. */
export type RazorpaySignaturePayload = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

export interface ShippingRate {
  method: ShippingMethod;
  cost: number;
  shippingDisplayKey: "FREE" | "PAID";
  estimatedDays: number;
}

export interface VendorBreakdown {
  vendorId: string;
  vendor: VendorInfo;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  shippingDisplayKey: "FREE" | "PAID";
  tax: { cgst: number; sgst: number; igst: number; total: number };
  taxDisplayKey: "IGST" | "CGST_SGST" | "GST";
  discount: number;
  /** The vendor's items with GST, before coupons, and what coupons take off them. */
  itemsTotal?: number;
  couponSavings?: number;
  total: number;
}

export interface CheckoutQuote {
  quoteRevision?: string;
  vendorBreakdowns: VendorBreakdown[];
  grandTotal: number;
  giftWrapFeeAmount?: number;
  cashbackAmount: number;
  /** Platform cashback offer included in `cashbackAmount`, when the order qualifies. */
  cashbackOffer?: { offerId: string; name: string; amount: number } | null;
  walletBalance: number;
  walletAmountToUse: number;
  amountDue: number;
  maxWalletApplicable?: number;
  appliedCoupon: {
    code: string;
    name?: string;
    discount: number;
    cashbackAmount?: number;
    type?: string;
  } | null;
  appliedCoupons?: Array<{
    freeShipping?: boolean;
    code: string;
    name?: string;
    discount: number;
    cashbackAmount?: number;
    type?: string;
  }>;
  /** Cart grand total meets COD min/max — PDP uses `codEligibleAtUnitPrice` for unit price. */
  codAvailable?: boolean;
  orderTotals: {
    merchandiseSubtotal: number;
    shippingTotal: number;
    shippingDisplayKey: "FREE" | "PAID";
    taxTotal: number;
    cgst: number;
    sgst: number;
    igst: number;
    discountTotal: number;
    taxDisplayKey: "IGST" | "CGST_SGST" | "GST";
    giftWrapFeeAmount?: number;
    /**
     * The bill as the customer sees it, all GST-inclusive: itemsTotal − couponSavings +
     * shippingTotal (+ gift wrap) = grand total; taxTotal is the GST inside it.
     */
    itemsTotal?: number;
    couponSavings?: number;
  };
}
