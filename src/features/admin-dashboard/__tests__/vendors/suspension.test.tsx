import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import { LABELS } from "@/shared/constants/labels";
import { mapSubOrderToShipmentSummary } from "@/shared/utils/orders/orderShipmentSummary";
import { AdminOrderShipmentItem } from "../../components/orders/AdminOrderShipmentAction/AdminOrderShipmentItem.component";
import { SuspendedSellerOrders } from "../../components/vendors/SuspendedSellerOrders/SuspendedSellerOrders.component";
import { SuspendVendorAction } from "../../components/vendors/SuspendVendorAction.component";

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider
    client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
  >
    {children}
  </QueryClientProvider>
);
const patch = () => vi.spyOn(apiClient, "patch").mockResolvedValue({} as never);
const part = (status: string, sellerSuspended: boolean) =>
  mapSubOrderToShipmentSummary({
    id: "s1",
    status,
    sellerSuspended,
    vendor: { businessName: "Kettle House" },
  })!;

afterEach(() => vi.restoreAllMocks());

describe("suspending a vendor", () => {
  it("says what happens and can cancel their open orders at once", async () => {
    const send = patch();
    const done = vi.fn();
    render(
      <SuspendVendorAction
        vendorId="v1"
        vendorName="Kettle House"
        onDone={done}
      />,
    );
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: LABELS.suspend }));
    expect(screen.getByRole("dialog")).toHaveTextContent("cannot sign in");
    await user.type(screen.getByRole("textbox"), "Counterfeit goods");
    await user.click(
      screen.getByRole("checkbox", { name: LABELS.suspendCancelOrders }),
    );
    await user.click(
      screen.getAllByRole("button", { name: LABELS.suspend }).at(-1)!,
    );
    expect(send).toHaveBeenCalledWith(API.vendors.suspend("v1"), {
      reason: "Counterfeit goods",
      cancelActiveOrders: true,
    });
    await waitFor(() => expect(done).toHaveBeenCalled());
  });
});

describe("a suspended seller's open order parts", () => {
  const item = (summary: ReturnType<typeof part>) =>
    render(
      <ul>
        <AdminOrderShipmentItem
          orderId="o1"
          shipment={summary}
          isRetrying={false}
          onRetryRefund={vi.fn()}
        />
      </ul>,
      { wrapper },
    );

  it("can be shipped by the platform with a tracking number", async () => {
    const send = patch();
    item(part("CONFIRMED", true));
    const user = userEvent.setup();
    const ship = screen.getByRole("button", { name: LABELS.markShipped });
    expect(ship).toBeDisabled();
    await user.type(
      screen.getByRole("textbox", { name: LABELS.shipmentTrackingNumber }),
      "TRK-1",
    );
    await user.click(ship);
    expect(send).toHaveBeenCalledWith(API.suborders.status("s1"), {
      status: "SHIPPED",
      trackingId: "TRK-1",
    });
  });

  it("show cancelling as a button, not a full-width menu row", () => {
    item(part("PENDING", true));
    expect(
      screen.getByRole("button", { name: LABELS.cancelSubOrder }),
    ).toHaveClass("w-auto");
  });

  it("can be cancelled, after a confirmation", async () => {
    const send = patch();
    item(part("PENDING", true));
    const user = userEvent.setup();
    await user.click(
      screen.getByRole("button", { name: LABELS.cancelSubOrder }),
    );
    await user.click(
      screen.getAllByRole("button", { name: LABELS.cancelSubOrder }).at(-1)!,
    );
    expect(send).toHaveBeenCalledWith(API.suborders.status("s1"), {
      status: "CANCELLED",
    });
  });

  it("offers fulfillment for an active seller and hides it after delivery", () => {
    const active = item(part("CONFIRMED", false));
    expect(
      screen.getByRole("button", { name: LABELS.markShipped }),
    ).toBeVisible();
    active.unmount();
    item(part("DELIVERED", true));
    expect(
      screen.queryByRole("button", { name: LABELS.markShipped }),
    ).toBeNull();
  });

  it("are listed on the vendor's page", async () => {
    const get = vi
      .spyOn(apiClient, "getWithResponse")
      .mockImplementation((path) =>
        Promise.resolve({
          success: true,
          data: path.includes("status=CONFIRMED")
            ? [
                {
                  id: "s1",
                  orderId: "o1",
                  orderReference: "ORD-77",
                  status: "CONFIRMED",
                  subtotal: 500,
                },
              ]
            : [],
        } as never),
      );
    render(<SuspendedSellerOrders vendorId="v1" />, { wrapper });
    expect(await screen.findByText("ORD-77")).toBeVisible();
    expect(get.mock.calls.every(([path]) => path.includes("vendorId=v1"))).toBe(
      true,
    );
    expect(
      screen.getByRole("button", { name: LABELS.markShipped }),
    ).toBeInTheDocument();
  });
});
