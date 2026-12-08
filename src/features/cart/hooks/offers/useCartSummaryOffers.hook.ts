"use client";

import { useCart } from "../../api/cart/cart.queries";
import { useCartCoupons } from "../coupons/useCartCoupons.hook";

/** The cart's coupon controls and categories, for summaries outside the cart page. */
export function useCartSummaryOffers() {
  const { data: cart } = useCart();
  const coupons = useCartCoupons({ cart });

  return {
    categoryIds: (cart?.items ?? []).map(
      (item) => item.product.categoryId ?? null,
    ),
    couponProps: {
      couponInput: coupons.couponInput,
      couponMessage: coupons.couponMessage,
      couponError: coupons.couponError,
      couponPending: coupons.couponPending,
      appliedCouponCode: coupons.appliedCouponCode,
      appliedDiscount: coupons.appliedDiscount,
      appliedCoupons: coupons.appliedCoupons,
      inactiveCoupons: coupons.inactiveCoupons,
      eligible: coupons.eligible,
      eligibleLoading: coupons.eligibleLoading,
      eligibleError: coupons.eligibleError,
      onCouponInputChange: coupons.setCouponInput,
      onApplyCoupon: coupons.applyCoupon,
      onApplyEligible: coupons.applyEligible,
      onRemoveCoupon: coupons.removeCoupon,
    },
  };
}
