import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { ProductListingPage } from "../pages/listing/ProductListingPage/ProductListingPage.page";

const navigation = vi.hoisted(() => ({ search: "" }));
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(navigation.search),
  usePathname: () => "/products",
  useRouter: () => ({ replace: vi.fn(), push: vi.fn() }),
}));

const tree = [
  {
    id: "dept",
    name: "Automotive",
    slug: "automotive",
    children: [
      { id: "sub", name: "Motorcycle", slug: "motorcycle", parentId: "dept" },
    ],
  },
];

describe("a shop page narrowed to a subcategory", () => {
  beforeEach(() => {
    navigation.search = "categoryId=sub";
    vi.spyOn(apiClient, "get").mockImplementation(
      (path) =>
        Promise.resolve(
          path === API.categories.list ? tree : { facets: [] },
        ) as never,
    );
    vi.spyOn(apiClient, "getWithResponse").mockResolvedValue({
      success: true,
      data: [],
      meta: { pagination: { total: 0, page: 1, limit: 24, totalPages: 0 } },
    } as never);
  });
  afterEach(() => vi.restoreAllMocks());

  it("names it in the heading, the filter chip and the empty state", async () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <ProductListingPage />
      </QueryClientProvider>,
    );

    expect(
      await screen.findByRole("heading", { name: "Motorcycle" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        formatLabel(LABELS.activeFilterCategory, { value: "Motorcycle" }),
      ),
    ).toBeInTheDocument();
    expect(
      await screen.findByText(
        formatLabel(LABELS.noCategoryProductsHintNamed, {
          name: "Motorcycle",
        }),
      ),
    ).toBeInTheDocument();
  });
});
