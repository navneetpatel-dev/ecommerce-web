import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AdminOrdersPage } from "../AdminOrdersPage.page";
import { ordersApi } from "@/features/orders";

const mockReplace = vi.fn();
let mockSearchParams = new URLSearchParams();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    replace: mockReplace,
  }),
  usePathname: () => "/admin/orders",
  useSearchParams: () => mockSearchParams,
}));

vi.mock("@/shared/components/system/RequirePermission.component", () => ({
  RequirePermission: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/features/orders", () => ({
  ordersApi: {
    myOrders: vi.fn().mockResolvedValue({
      items: [
        {
          id: "ORD-001",
          status: "PENDING",
          total: 100,
          paymentMethod: "CASH_ON_DELIVERY",
          paymentStatus: "PENDING",
          createdAt: "2026-11-17T00:00:00.000Z",
        },
      ],
      total: 1,
      page: 1,
      totalPages: 1,
    }),
    updateStatus: vi.fn().mockResolvedValue({ message: "Updated" }),
    cancel: vi.fn().mockResolvedValue({ orderId: "ord-1", cancelled: true }),
    detail: vi.fn().mockResolvedValue(null),
  },
  ordersKeys: {
    detail: vi.fn((id: string) => ["orders", "detail", id]),
  },
}));

describe("AdminOrdersPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSearchParams = new URLSearchParams();
  });

  it("cancels through the admin status action and refreshes the list", async () => {
    const user = userEvent.setup();
    render(
      <QueryClientProvider client={new QueryClient()}>
        <AdminOrdersPage />
      </QueryClientProvider>,
    );

    await user.click(
      (await screen.findAllByRole("button", { name: "More actions" }))[0]!,
    );
    await user.click(
      await screen.findByRole("button", { name: "Cancel order" }),
    );
    const dialog = await screen.findByRole("dialog");
    await user.click(
      within(dialog).getByRole("button", { name: "Cancel order" }),
    );

    await waitFor(() => expect(ordersApi.myOrders).toHaveBeenCalledTimes(2));
    expect(ordersApi.updateStatus).toHaveBeenCalledWith("ORD-001", "CANCELLED");
    expect(ordersApi.cancel).not.toHaveBeenCalled();
  });

  it("renders orders table and calls ordersApi.myOrders exactly once on mount", async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <QueryClientProvider client={queryClient}>
        <AdminOrdersPage />
      </QueryClientProvider>,
    );

    await waitFor(() => {
      expect(screen.getAllByText(/pending/i).length).toBeGreaterThanOrEqual(1);
    });

    // Verify ordersApi.myOrders was called exactly once on mount (no infinite loops)
    expect(ordersApi.myOrders).toHaveBeenCalledTimes(1);
    expect(mockReplace).not.toHaveBeenCalled();
  });
});
