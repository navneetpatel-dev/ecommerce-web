import {
  keepPreviousData,
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { checkoutApi } from "./checkout.api";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { PINCODE_PATTERN } from "@/shared/constants/geo/pincode";
import type { Address } from "@/shared/api/types";

export type CheckoutQuoteInput = {
  addressId: string | null;
  shippingMethodByVendor: Record<string, string>;
  /** The coupons applying on the cart; absent until the cart has loaded. */
  couponCodes?: string[];
  walletAmountToUse?: number;
  /** In the query key so toggling gift wrap live-refetches the fee. */
  giftWrap?: boolean;
  /** API payment method (`razorpay` / `cod`), for cashback offers limited to one. */
  paymentMethod?: string;
};

const checkoutQuoteKey = ["checkout", "quote"] as const;

export const checkoutKeys = {
  addresses: ["addresses"] as const,
  shippingRates: (pincode: string, vendorId: string) =>
    ["shipping", "rates", pincode, vendorId] as const,
  pdpShippingRates: (
    pincode: string,
    productId: string,
    variantId?: string | null,
    vendorId?: string | null,
  ) => ["shipping", "pdp", pincode, productId, variantId, vendorId] as const,
  quotes: checkoutQuoteKey,
  quote: (input: CheckoutQuoteInput) => [...checkoutQuoteKey, input] as const,
};

function sortAddresses(list: Address[]) {
  return [...list].sort((a, b) => {
    if (a.isDefault !== b.isDefault) return a.isDefault ? -1 : 1;
    return 0;
  });
}

export function useAddresses() {
  const accessToken = useAuthStore((s) => s.accessToken);

  return useQuery({
    queryKey: checkoutKeys.addresses,
    queryFn: () => checkoutApi.getAddresses(),
    // The token, not `currentUser` (see `useWalletBalance`): a hydrated snapshot
    // is not a session, and `/checkout` is deliberately not behind `AuthGate` —
    // guests use it and get prompted — so a `currentUser` gate meant every
    // signed-in customer's cold load fired `GET /addresses` with no bearer, got
    // the guaranteed 401, then rode the refresh round-trip to retry it.
    // `useCheckoutAddresses` holds the address-step skeleton until this token
    // arrives, because a disabled query reports `isLoading: false`.
    enabled: Boolean(accessToken),
  });
}

export function useCreateAddress() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: Parameters<typeof checkoutApi.createAddress>[0]) =>
      checkoutApi.createAddress(body),
    onSuccess: (created) => {
      queryClient.setQueryData<(typeof created)[]>(
        checkoutKeys.addresses,
        (prev) => {
          const list = prev ?? [];
          const without = list.filter((a) => a.id !== created.id);
          if (created.isDefault) {
            return sortAddresses([
              created,
              ...without.map((a) => ({ ...a, isDefault: false })),
            ]);
          }
          return sortAddresses([created, ...without]);
        },
      );
      void queryClient.invalidateQueries({ queryKey: checkoutKeys.addresses });
    },
  });
}

/**
 * One definition of the per-vendor rate lookup. The shipping cards run it once per vendor;
 * the shipping step runs it for every vendor at once (via `useQueries`) to know whether the
 * customer's selection can actually be quoted. Same key either way, so one cache entry.
 */
export function shippingRatesQueryOptions(pincode: string, vendorId: string) {
  return {
    queryKey: checkoutKeys.shippingRates(pincode, vendorId),
    queryFn: () => checkoutApi.getShippingRates(pincode, { vendorId }),
    enabled: PINCODE_PATTERN.test(pincode) && Boolean(vendorId),
  };
}

export function useShippingRates(pincode: string, vendorId: string) {
  return useQuery(shippingRatesQueryOptions(pincode, vendorId));
}

export function useCheckoutQuote(input: CheckoutQuoteInput) {
  return useQuery({
    queryKey: checkoutKeys.quote(input),
    queryFn: () =>
      checkoutApi.getCheckoutQuote(
        input as Parameters<typeof checkoutApi.getCheckoutQuote>[0],
      ),
    placeholderData: keepPreviousData,
    enabled:
      !!input.addressId && Object.keys(input.shippingMethodByVendor).length > 0,
  });
}

export function usePlaceOrder() {
  return useMutation({
    mutationFn: ({
      body,
      key,
    }: {
      body: Parameters<typeof checkoutApi.placeOrder>[0];
      key: string;
    }) => checkoutApi.placeOrder(body, key),
  });
}
