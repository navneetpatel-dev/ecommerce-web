"use client";

import { useCallback } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { couponsApi } from "@/features/coupons";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import type { EligibleCoupon } from "@/shared/api/types";

import { CART_OFFERS_LIMIT } from "../../constants/coupons/cartOffers";

const ELIGIBLE_OFFERS_KEY = ["coupons", "eligible"] as const;

interface UseCouponEligibilityResult {
  eligible: EligibleCoupon[];
  eligibleLoading: boolean;
  eligibleError: string | null;
  loadEligible: () => Promise<void>;
}

/**
 * Loads the signed-in shopper's eligible coupon offers for the cart. The cart page, the
 * cart drawer and checkout read one cache, so applying on one updates the others.
 */
export function useCouponEligibility(
  enabled: boolean,
  hasItems: boolean,
  /** Changes with the cart's items and applied codes, so offers never go stale. */
  cartSignature: string,
): UseCouponEligibilityResult {
  const queryClient = useQueryClient();
  const accessToken = useAuthStore((s) => s.accessToken);
  const userId = useAuthStore((s) => s.currentUser?.id);
  const active = enabled && hasItems && Boolean(accessToken);

  // Offers are supplementary: a failure is shown in place and the cart stays usable.
  const { data, error, isLoading } = useQuery({
    queryKey: [...ELIGIBLE_OFFERS_KEY, userId, cartSignature],
    queryFn: () => couponsApi.eligible({ limit: CART_OFFERS_LIMIT }),
    enabled: active,
    retry: false,
    placeholderData: (previousData) => previousData,
  });

  const loadEligible = useCallback(
    () => queryClient.invalidateQueries({ queryKey: ELIGIBLE_OFFERS_KEY }),
    [queryClient],
  );

  return {
    eligible: active ? (data ?? []) : [],
    eligibleLoading: active && isLoading,
    eligibleError: error
      ? getApiErrorMessage(error, LABELS.couldNotLoadOptions)
      : null,
    loadEligible,
  };
}
