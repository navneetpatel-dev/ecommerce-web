import type { ReactNode } from "react";
import { act, renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import type { Address, CurrentUser } from "@/shared/api/types";
import { checkoutApi } from "../checkout.api";
import { checkoutKeys, useAddresses } from "../checkout.queries";
import { usersApi } from "@/features/users";
import { useCheckoutStore } from "../../../store/checkout.store";
import { useCheckoutAddresses } from "../../../hooks/address/useCheckoutAddresses.hook";

vi.mock("../checkout.api", () => ({
  checkoutApi: {
    getAddresses: vi.fn(),
    createAddress: vi.fn(),
  },
}));

// `useCheckoutAddresses` pulls the cart, the delivery-area hooks and the auth
// prompt; only the gate under test matters here.
vi.mock("@/features/cart", () => ({
  useCart: () => ({ data: undefined }),
  groupItemsByVendor: () => ({}),
}));

const { setDeliveryLocation } = vi.hoisted(() => ({
  setDeliveryLocation: vi.fn(),
}));
vi.mock("@/shared/hooks/delivery/useDeliveryLocation.hook", () => ({
  useDeliveryLocation: () => ({ setDeliveryLocation }),
  useDeliveryServiceability: () => ({ isLoading: false }),
}));

vi.mock("@/shared/hooks/auth/useRequireAuth.hook", () => ({
  useRequireAuth: () => ({ requireAuth: () => true, isAuthenticated: true }),
}));

const customer: CurrentUser = {
  id: "user-1",
  email: "shopper@example.com",
  name: "Shopper",
  phone: null,
  role: "CUSTOMER",
  vendorId: null,
  emailVerified: true,
};

function makeWrapper(
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } }),
) {
  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    );
  }
  return Wrapper;
}

describe("saved addresses wait for the access token", () => {
  beforeEach(() => {
    vi.mocked(checkoutApi.getAddresses).mockReset();
    setDeliveryLocation.mockClear();
    useCheckoutStore.getState().resetCheckout();
    useAuthStore.setState({
      accessToken: null,
      currentUser: null,
      authBootstrapped: false,
    });
  });

  afterEach(() => vi.restoreAllMocks());

  it("does not ask for addresses when only a snapshot is hydrated", async () => {
    useAuthStore.setState({ currentUser: customer });

    const { result } = renderHook(() => useAddresses(), {
      wrapper: makeWrapper(),
    });

    await waitFor(() => {
      expect(result.current.fetchStatus).toBe("idle");
    });
    expect(checkoutApi.getAddresses).not.toHaveBeenCalled();
  });

  it("holds the address-step skeleton through the pre-token window", async () => {
    // The compensation for the gate: a disabled query reports `isLoading: false`,
    // so without `awaitingSession` the checkout address step would flash "no
    // saved addresses" for the whole bootstrap window instead of its skeleton.
    useAuthStore.setState({ currentUser: customer });

    const { result } = renderHook(() => useCheckoutAddresses(), {
      wrapper: makeWrapper(),
    });

    expect(result.current.isLoadingAddresses).toBe(true);
    expect(checkoutApi.getAddresses).not.toHaveBeenCalled();
  });

  it("leaves guests untouched — no request, no skeleton", async () => {
    useAuthStore.setState({ authBootstrapped: true });

    const { result } = renderHook(() => useCheckoutAddresses(), {
      wrapper: makeWrapper(),
    });

    expect(result.current.isLoadingAddresses).toBe(false);
    expect(checkoutApi.getAddresses).not.toHaveBeenCalled();
  });

  it("fetches addresses once the token exists", async () => {
    vi.mocked(checkoutApi.getAddresses).mockResolvedValue([]);
    // `authBootstrapped` false is the real order of events (the refresh writes
    // the token before the bootstrap's `finally` flips the flag); the hold keeps
    // the skeleton up through it either way, so the assertion below is that the
    // skeleton is released once the session has settled.
    useAuthStore.setState({
      currentUser: customer,
      accessToken: "token",
      authBootstrapped: true,
    });

    const { result } = renderHook(() => useCheckoutAddresses(), {
      wrapper: makeWrapper(),
    });

    await waitFor(() => {
      expect(checkoutApi.getAddresses).toHaveBeenCalledTimes(1);
    });
    await waitFor(() => {
      expect(result.current.isLoadingAddresses).toBe(false);
    });
  });

  it("refreshes the selected delivery area, shipping methods and checkout quote after an edit", async () => {
    let address: Address = {
      id: "saved",
      userId: customer.id,
      line1: "721 Church Street",
      line2: null,
      city: "Jaipur",
      state: "Rajasthan",
      country: "India",
      pincode: "302609",
      isDefault: true,
    };
    vi.mocked(checkoutApi.getAddresses).mockImplementation(async () => [
      address,
    ]);
    const update = vi
      .spyOn(usersApi, "updateAddress")
      .mockImplementation(async (_id, body) => {
        address = { ...address, ...body };
        return address;
      });
    useAuthStore.setState({
      accessToken: "token",
      authBootstrapped: true,
      currentUser: customer,
    });

    const queryClient = new QueryClient();
    const quoteKey = checkoutKeys.quote({
      addressId: address.id,
      shippingMethodByVendor: { vendor: "EXPRESS" },
      walletAmountToUse: 0,
    });
    queryClient.setQueryData(quoteKey, {});
    const { result } = renderHook(() => useCheckoutAddresses(), {
      wrapper: makeWrapper(queryClient),
    });
    await waitFor(() =>
      expect(setDeliveryLocation).toHaveBeenCalledWith("302609", "Rajasthan"),
    );
    act(() =>
      useCheckoutStore.getState().setShippingMethod("vendor", "EXPRESS"),
    );

    await act(() =>
      result.current.onUpdateAddress(address.id, {
        ...address,
        pincode: "302001",
      }),
    );

    expect(update).toHaveBeenCalledWith(
      "saved",
      expect.objectContaining({ pincode: "302001" }),
    );
    expect(result.current.addressId).toBe("saved");
    await waitFor(() => {
      expect(result.current.addresses?.[0]?.pincode).toBe("302001");
      expect(setDeliveryLocation).toHaveBeenLastCalledWith(
        "302001",
        "Rajasthan",
      );
    });
    expect(useCheckoutStore.getState().shippingMethodByVendor).toEqual({});
    expect(queryClient.getQueryState(quoteKey)?.isInvalidated).toBe(true);
  });
});
