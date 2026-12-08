"use client";

import { CartCouponSection } from "../coupons/CartCouponSection.component";
import { useCartSummaryOffers } from "../../hooks/offers/useCartSummaryOffers.hook";

/**
 * The cart page's offers block for another order summary. Coupons that stopped applying
 * are left out: checkout already explains them above the steps.
 */
export function CartSummaryOffers() {
  const { couponProps, categoryIds } = useCartSummaryOffers();

  return (
    <CartCouponSection
      {...couponProps}
      inactiveCoupons={[]}
      cashbackCategoryIds={categoryIds}
    />
  );
}
