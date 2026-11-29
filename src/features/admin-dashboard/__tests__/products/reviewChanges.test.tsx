import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import { LABELS } from "@/shared/constants/labels";
import { ApiError } from "@/shared/types/apiError.types";
import { ReviewChanges } from "../../components/vendors/ReviewChanges/ReviewChanges.component";
import { ProductModerationRowActions } from "../../components/vendors/ProductModerationTable/ProductModerationRowActions.component";

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider
    client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
  >
    {children}
  </QueryClientProvider>
);

const answer = (data: unknown) =>
  vi.spyOn(apiClient, "get").mockResolvedValue(data as never);

describe("what a reviewer is shown of a listing sent back", () => {
  afterEach(() => vi.restoreAllMocks());

  it("lists each changed figure with the approved and the new value", async () => {
    const get = answer([
      { field: "VARIANT_PRICE", sku: "KTL-1", before: 1299, after: 1450 },
      {
        field: "CATEGORY",
        sku: null,
        before: "Cookware",
        after: "Appliances",
        beforeGstPercent: 12,
        afterGstPercent: 18,
      },
      { field: "COD", sku: null, before: null, after: false },
      { field: "NEW_OPTION", sku: "KTL-2", before: null, after: 1799 },
    ]);
    render(<ReviewChanges productId="p1" />, { wrapper });

    expect(await screen.findByText("Price of option KTL-1")).toBeVisible();
    expect(get).toHaveBeenCalledWith(API.products.reviewChanges("p1"));
    const text = screen.getByRole("list").textContent!;
    for (const part of [
      "₹1,299.00",
      "₹1,450.00",
      "Category (GST 12% to 18%)",
      "Cookware",
      "Appliances",
      LABELS.reviewCodInherit,
      LABELS.reviewCodOff,
      "New option KTL-2",
      "₹1,799.00",
    ]) {
      expect(text).toContain(part);
    }
  });

  it("shows nothing for a listing with no changes to compare", async () => {
    const get = answer([]);
    const { container } = render(<ReviewChanges productId="p1" />, {
      wrapper,
    });
    await waitFor(() => expect(get).toHaveBeenCalled());
    expect(container).toBeEmptyDOMElement();
  });

  it("says so when the changes cannot be loaded", async () => {
    vi.spyOn(apiClient, "get").mockRejectedValue(new Error("down"));
    render(<ReviewChanges productId="p1" />, { wrapper });
    expect(await screen.findByRole("alert")).toHaveTextContent(
      LABELS.reviewChangesFailed,
    );
  });

  it("keeps the approval dialog open with the reason when approval is refused", async () => {
    const refused = new ApiError(
      "VALIDATION_ERROR",
      "Its category is archived.",
    );
    render(
      <ProductModerationRowActions
        product={{ id: "p1", name: "Kettle" } as never}
        rowBusy={false}
        onApprove={() => Promise.reject(refused)}
        onReject={vi.fn()}
      />,
    );
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: LABELS.approve }));
    await user.click(
      screen.getAllByRole("button", { name: LABELS.approve }).at(-1)!,
    );
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Its category is archived.",
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
