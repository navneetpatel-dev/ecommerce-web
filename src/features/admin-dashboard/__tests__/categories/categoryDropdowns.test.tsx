import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { LABELS } from "@/shared/constants/labels";
import { PROMO_BANNER_LINK_TYPE } from "@/shared/constants/statuses";
import { expectWholeCategoryTree } from "@/shared/testing/categoryDropdown";
import { AdminProductsFilters } from "../../components/vendors/AdminProductsFilters.component";
import { useProductListFilters } from "../../hooks/vendors/useProductListFilters.hook";
import { PromoBannerTargetField } from "../../pages/promo-banners/AdminPromoBannersPage/PromoBannerTargetField.component";

const navigation = vi.hoisted(() => ({ search: "" }));
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(navigation.search),
  usePathname: () => "/admin/products",
  useRouter: () => ({ replace: vi.fn(), push: vi.fn() }),
}));

const noop = () => undefined;

afterEach(() => vi.restoreAllMocks());

describe("the admin's category dropdowns", () => {
  it("offer every level in the product filter", async () => {
    await expectWholeCategoryTree(
      <AdminProductsFilters
        search=""
        status=""
        categoryId="leaf"
        onSearchChange={noop}
        onStatusChange={noop}
        onCategoryChange={noop}
        onClear={noop}
      />,
      LABELS.category,
    );
  });

  it("offer every level as a promo banner's target", async () => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        disconnect() {}
        unobserve() {}
      },
    );
    vi.spyOn(apiClient, "getWithResponse").mockResolvedValue({
      success: true,
      data: [
        {
          id: "dept",
          name: "Electronics",
          depth: 0,
          imageUrl: null,
          path: "",
          gstPercentage: 18,
          gstPercentageAbove: null,
          priceBandThreshold: null,
        },
        {
          id: "sub",
          name: "Audio",
          depth: 1,
          imageUrl: null,
          path: "Electronics",
          gstPercentage: 18,
          gstPercentageAbove: null,
          priceBandThreshold: null,
        },
        {
          id: "leaf",
          name: "Speakers",
          depth: 2,
          imageUrl: null,
          path: "Electronics › Audio",
          gstPercentage: 18,
          gstPercentageAbove: null,
          priceBandThreshold: null,
        },
      ],
      meta: { pagination: { page: 1, limit: 25, total: 3, totalPages: 1 } },
    } as never);

    render(
      <QueryClientProvider client={new QueryClient()}>
        <PromoBannerTargetField
          linkType={PROMO_BANNER_LINK_TYPE.CATEGORY}
          linkUrl=""
          onLinkUrlChange={noop}
          linkTargetId=""
          onLinkTargetIdChange={noop}
        />
      </QueryClientProvider>,
    );

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: LABELS.category }));
    for (const name of ["Electronics", "Audio", "Speakers"]) {
      const matches = await screen.findAllByText(name);
      expect(matches.length).toBeGreaterThan(0);
    }
    vi.unstubAllGlobals();
  });

  it("list a department's subcategory products on both product lists", () => {
    navigation.search = "categoryId=dept";
    const { result } = renderHook(() => useProductListFilters());
    expect(result.current.query).toMatchObject({
      categoryId: "dept",
      includeDescendants: true,
    });
  });
});
