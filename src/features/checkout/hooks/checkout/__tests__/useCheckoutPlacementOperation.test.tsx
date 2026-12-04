import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { checkoutApi } from "../../../api/checkout/checkout.api";
import { useCheckoutPlacementOperation } from "../useCheckoutPlacementOperation.hook";

const mocks = vi.hoisted(() => ({ router: { replace: vi.fn() } }));
vi.mock("next/navigation", () => ({ useRouter: () => mocks.router }));
vi.mock("../../../api/checkout/checkout.queries", () => ({
  usePlaceOrder: () => ({ isPending: false }),
}));

afterEach(() => {
  sessionStorage.clear();
  vi.restoreAllMocks();
  mocks.router.replace.mockReset();
});

it("opens the committed order after a reload with an unconfirmed placement", async () => {
  sessionStorage.setItem("checkout-placement:buyer", "earlier-operation");
  const recover = vi
    .spyOn(checkoutApi, "recoverPlacement")
    .mockResolvedValue({ orderId: "committed-order" });
  renderHook(() => useCheckoutPlacementOperation("buyer"));
  await waitFor(() =>
    expect(mocks.router.replace).toHaveBeenCalledWith(
      "/orders/committed-order",
    ),
  );
  expect(recover).toHaveBeenCalledWith("earlier-operation");
  expect(sessionStorage.getItem("checkout-placement:buyer")).toBeNull();
});
