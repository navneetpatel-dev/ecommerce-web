import { useEffect, useMemo, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useUpdateAccountAddress } from "@/features/account";
import { useCheckoutStore } from "@/features/checkout/store/checkout.store";
import {
  checkoutKeys,
  useAddresses,
  useCreateAddress,
} from "../../api/checkout/checkout.queries";
import { useRequireAuth } from "@/shared/hooks/auth/useRequireAuth.hook";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { useCart, groupItemsByVendor } from "@/features/cart";
import {
  useDeliveryLocation,
  useDeliveryServiceability,
} from "@/shared/hooks/delivery/useDeliveryLocation.hook";
import { PATHS } from "@/shared/constants/paths/paths";
import { LABELS } from "@/shared/constants/labels";
import type { AddressInput } from "@/shared/api/types";

/**
 * Checkout address concern (Rule 3): saved-address loading, default
 * selection, sign-in-guarded address changes, and the delivery area the chosen
 * address implies.
 */
export function useCheckoutAddresses() {
  const setAddress = useCheckoutStore((s) => s.setAddress);
  const addressId = useCheckoutStore((s) => s.addressId);
  const currentUser = useAuthStore((s) => s.currentUser);
  const authBootstrapped = useAuthStore((s) => s.authBootstrapped);
  const { data: addresses, isLoading } = useAddresses();
  const createAddress = useCreateAddress();
  const updateAddress = useUpdateAccountAddress();
  const queryClient = useQueryClient();
  const { requireAuth } = useRequireAuth();
  const { data: cart } = useCart();
  const { setDeliveryLocation } = useDeliveryLocation();
  const clearShippingMethods = useCheckoutStore((s) => s.clearShippingMethods);
  const previousArea = useRef<{ pincode: string; state: string } | null>(null);

  /**
   * `useAddresses` waits for the access token so a cold load cannot fire an
   * unauthenticated `GET /addresses`, but a *disabled* query reports
   * `isLoading: false` — so without this the address step would flash "no saved
   * addresses" for the whole bootstrap window instead of the skeleton it shows
   * today. A hydrated snapshot is the hint that a session is on its way; guests
   * (`currentUser` null) are untouched and never wait.
   */
  const awaitingSession = Boolean(currentUser) && !authBootstrapped;

  // Prefer default address, otherwise first saved address
  useEffect(() => {
    if (!addresses?.length) return;
    const stillValid = addressId && addresses.some((a) => a.id === addressId);
    if (stillValid) return;
    const preferred = addresses.find((a) => a.isDefault) ?? addresses[0];
    if (preferred) setAddress(preferred.id);
  }, [addresses, addressId, setAddress]);

  // The chosen address *is* the delivery area: the serviceability gate, the cart chip and
  // the address-step notice all have to follow the address the customer picked, not a
  // pincode typed earlier in the funnel.
  useEffect(() => {
    const selected = addresses?.find((address) => address.id === addressId);
    if (!selected?.pincode) return;
    const area = {
      pincode: selected.pincode.trim(),
      state: selected.state?.trim() ?? "",
    };
    if (
      previousArea.current &&
      (previousArea.current.pincode !== area.pincode ||
        previousArea.current.state !== area.state)
    ) {
      clearShippingMethods();
    }
    previousArea.current = area;
    setDeliveryLocation(area.pincode, area.state || null);
  }, [addresses, addressId, setDeliveryLocation, clearShippingMethods]);

  // One vendor that doesn't serve the area blocks the address step: the order would be
  // rejected at payment, so it has to surface where the address is chosen.
  const cartItems = cart?.items;
  const vendorIds = useMemo(
    () => Object.keys(cartItems ? groupItemsByVendor(cartItems) : {}),
    [cartItems],
  );
  const deliveryArea = useDeliveryServiceability(vendorIds);

  const requireAddressSession = () =>
    requireAuth({
      title: LABELS.addShippingAddressTitle,
      message: LABELS.addShippingAddressMessage,
      redirectTo: PATHS.checkout,
    });

  const onCreateAddress = async (body: AddressInput) => {
    if (!requireAddressSession()) throw new Error(LABELS.signInRequired);

    const created = await createAddress.mutateAsync(body);
    setAddress(created.id);
  };

  const onUpdateAddress = async (addressId: string, body: AddressInput) => {
    if (!requireAddressSession()) throw new Error(LABELS.signInRequired);

    await updateAddress.mutateAsync({ addressId, body });
    void queryClient.invalidateQueries({ queryKey: checkoutKeys.quotes });
  };

  return {
    addressId,
    addresses,
    deliveryArea,
    isLoadingAddresses: awaitingSession || isLoading,
    isSavingAddress: createAddress.isPending || updateAddress.isPending,
    onSelectAddress: setAddress,
    onCreateAddress,
    onUpdateAddress,
  };
}
