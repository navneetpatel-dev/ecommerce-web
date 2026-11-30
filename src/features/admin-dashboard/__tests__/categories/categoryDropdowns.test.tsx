import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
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
    await expectWholeCategoryTree(
      <PromoBannerTargetField
        linkType={PROMO_BANNER_LINK_TYPE.CATEGORY}
        linkUrl=""
        onLinkUrlChange={noop}
        linkTargetId=""
        onLinkTargetIdChange={noop}
      />,
      LABELS.category,
    );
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
