import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { RecordDetailDialog } from "../RecordDetailDialog.component";
import { RecordDetailObjectView } from "../RecordDetailObjectView.component";
import { RecordDetailListView } from "../RecordDetailListView.component";

vi.mock("@/shared/api/client/client", () => ({ apiClient: { get: vi.fn() } }));
const categoryId = "4f41b4ec-39e0-4d12-bdca-d2790d5c49f0";
const childId = "93df93f1-5cc5-4325-bd67-b62185eecfd3";
function show(view: React.ReactNode) {
  return render(
    <QueryClientProvider
      client={
        new QueryClient({ defaultOptions: { queries: { retry: false } } })
      }
    >
      {view}
    </QueryClientProvider>,
  );
}
beforeEach(() => {
  vi.mocked(apiClient.get).mockReset();
});

describe("uniform record relationships", () => {
  it("shows selected categories with images and a full ancestor path, copies hidden IDs", async () => {
    const user = userEvent.setup();
    vi.mocked(apiClient.get).mockResolvedValue([
      {
        id: categoryId,
        name: "Home",
        imageUrl: "/home.jpg",
        children: [
          {
            id: "kitchen",
            name: "Kitchen",
            children: [
              { id: childId, name: "Cookware", imageUrl: "/cookware.jpg" },
            ],
          },
        ],
      },
    ]);
    show(
      <RecordDetailDialog
        open
        onOpenChange={vi.fn()}
        record={{
          id: "offer-private-id",
          name: "Cashback",
          categoryIds: [categoryId, childId],
        }}
      />,
    );
    expect(await screen.findByText("Cookware")).toBeInTheDocument();
    expect(screen.getByText("Home › Kitchen")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Cookware" })).toHaveAttribute(
      "src",
      expect.stringContaining("cookware.jpg"),
    );
    expect(screen.queryByText(categoryId)).not.toBeInTheDocument();
    expect(screen.queryByText(childId)).not.toBeInTheDocument();
    expect(screen.queryByText(/offer-private/)).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Copy Cookware ID" }));
    expect(await navigator.clipboard.readText()).toBe(childId);
    await user.click(
      screen.getByRole("button", { name: "Copy all Categories IDs" }),
    );
    expect(await navigator.clipboard.readText()).toBe(
      `${categoryId}, ${childId}`,
    );
    expect(apiClient.get).toHaveBeenCalledTimes(1);
  });

  it("resolves nested coupon scopes, excluded products, and specific customers", async () => {
    vi.mocked(apiClient.get).mockImplementation(async (path) => {
      if (path === "/api/categories")
        return [{ id: categoryId, name: "Footwear", imageUrl: "/shoe.jpg" }];
      if (path === "/api/products/product-1")
        return { name: "Walking shoes", images: [{ url: "/walking.jpg" }] };
      if (path === "/api/users/user-1")
        return { name: "Asha", avatarUrl: "/asha.jpg" };
      throw new Error("Not found");
    });
    show(
      <RecordDetailObjectView
        value={{
          applicableScope: { type: "category", ids: [categoryId] },
          excludedItems: { productIds: ["product-1"] },
          userRestriction: { type: "specific", value: ["user-1"] },
        }}
      />,
    );
    expect(await screen.findByText("Footwear")).toBeInTheDocument();
    expect(await screen.findByText("Walking shoes")).toBeInTheDocument();
    expect(await screen.findByText("Asha")).toBeInTheDocument();
    expect(screen.queryByText("user-1")).not.toBeInTheDocument();
  });

  it("preserves a known name and image when a lookup is denied", async () => {
    vi.mocked(apiClient.get).mockRejectedValue(new Error("Forbidden"));
    show(
      <RecordDetailObjectView
        value={{
          vendorId: "private-vendor",
          vendor: {
            id: "private-vendor",
            businessName: "Local Crafts",
            logoUrl: "/craft.jpg",
          },
        }}
      />,
    );
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Copy Local Crafts ID" }),
      ).toBeInTheDocument(),
    );
    expect(screen.queryByText("private-vendor")).not.toBeInTheDocument();
  });

  it("keeps all list item metadata and deeply nested arrays available", async () => {
    show(
      <RecordDetailListView
        fieldKey="items"
        items={[
          {
            id: "hidden-item",
            name: "Parcel",
            one: 1,
            two: 2,
            three: 3,
            four: 4,
            fifth: "Still visible",
            config: {
              deep: {
                nested: {
                  values: [
                    { note: "Deep detail", password: "must-never-render" },
                  ],
                },
              },
            },
          },
        ]}
      />,
    );
    expect(screen.getByText("Still visible")).toBeInTheDocument();
    expect(screen.getByText("Deep detail")).toBeInTheDocument();
    expect(screen.queryByText("must-never-render")).not.toBeInTheDocument();
    expect(screen.queryByText("hidden-item")).not.toBeInTheDocument();
  });
});
