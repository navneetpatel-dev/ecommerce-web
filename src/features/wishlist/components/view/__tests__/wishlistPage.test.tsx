import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { WishlistPage } from "../../../pages/view/WishlistPage.page";

vi.mock("@/shared/stores/notifications/toast.store", () => ({
  notifySuccess: vi.fn(),
}));

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider
    client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
  >
    {children}
  </QueryClientProvider>
);

const removed = {
  id: "w1",
  productId: "p1",
  priceAtAdd: 100,
  priceDropAmount: null,
  isAvailable: false,
  unavailableReason: "VARIANT_REMOVED",
  product: { id: "p1", name: "Travel Mug", slug: "travel-mug", variants: [] },
};
const alert = {
  id: "a1",
  variantId: "v1",
  options: { Colour: "Blue" },
  product: { id: "p2", name: "Cotton Apron", slug: "cotton-apron" },
  createdAt: "2026-11-14T10:00:00Z",
};

describe("the wishlist page", () => {
  let items: unknown[];

  beforeEach(() => {
    items = [removed];
    useAuthStore.setState({ accessToken: "t" });
    vi.spyOn(apiClient, "get").mockImplementation(async (path) => {
      if (path === API.inventory.stockAlerts) return [alert] as never;
      if (path === API.cashback.liveOffers) return [] as never;
      return { items } as never;
    });
  });
  afterEach(() => {
    vi.restoreAllMocks();
    useAuthStore.setState({ accessToken: null });
  });

  it("keeps a removed product as a card that only offers to remove it", async () => {
    render(<WishlistPage />, { wrapper });
    expect(await screen.findByText("Travel Mug")).toBeVisible();
    expect(screen.getByText(LABELS.wishlistRemovedHeading)).toBeVisible();
    expect(screen.getByText(LABELS.wishlistRemovedBody)).toBeVisible();
    expect(screen.queryByRole("link", { name: /Travel Mug/ })).toBeNull();
    const remove = vi
      .spyOn(apiClient, "delete")
      .mockResolvedValue(undefined as never);
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: /Remove Travel Mug/ }));
    expect(remove).toHaveBeenCalledWith(API.wishlist.item("p1"));
  });

  it("shows the price drop below the price and keeps the heart and review count visible", async () => {
    items = [
      {
        ...removed,
        priceDropAmount: 125.08,
        isAvailable: true,
        unavailableReason: null,
        product: {
          ...removed.product,
          basePrice: 302.08,
          displayPrice: 302.08,
          avgRating: 4.33,
          reviewCount: 3,
          stock: 5,
        },
      },
    ];
    render(<WishlistPage />, { wrapper });

    const note = await screen.findByText("Price dropped · You save ₹125.08");
    const price = screen.getByText("₹302.08");
    expect(
      price.compareDocumentPosition(note) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: "Travel Mug" })).toContainElement(
      note,
    );
    expect(screen.getByText("(3)")).toBeVisible();
    expect(
      screen.getByRole("button", { name: LABELS.removeFromWishlist }),
    ).toBeVisible();
  });

  it("lists the options being waited for and can stop an alert", async () => {
    items = [];
    const stop = vi
      .spyOn(apiClient, "delete")
      .mockResolvedValue(undefined as never);
    render(<WishlistPage />, { wrapper });
    const user = userEvent.setup();
    const tab = await screen.findByRole("button", {
      name: `${LABELS.wishlistTabAlerts} (1)`,
    });
    await user.click(tab);
    expect(tab).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "Cotton Apron" })).toHaveAttribute(
      "href",
      PATHS.product("cotton-apron"),
    );
    expect(screen.getByText(/Colour: Blue/)).toBeVisible();
    await user.click(
      screen.getByRole("button", { name: /Stop alert for Cotton Apron/ }),
    );
    await waitFor(() =>
      expect(stop).toHaveBeenCalledWith(API.inventory.stockAlert("a1")),
    );
  });
});
