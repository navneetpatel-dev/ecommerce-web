export interface CartPricingPreview {
  taxTotal: number;
  shippingTotal: number;
  shippingDisplayKey: "FREE" | "PAID";
  /** What coupons take off the items, GST included. */
  couponSavings?: number;
}

export interface CartCashback {
  payNow: number;
  cashbackAmount: number;
  code?: string | null;
}
