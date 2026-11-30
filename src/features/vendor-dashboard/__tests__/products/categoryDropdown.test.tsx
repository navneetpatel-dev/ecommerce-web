import { afterEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { LABELS } from "@/shared/constants/labels";
import { expectWholeCategoryTree } from "@/shared/testing/categoryDropdown";
import { vendorApi } from "../../api/overview/vendor.api";
import { ProductsTableHeader } from "../../components/products/ProductsTable/ProductsTableHeader.component";

const noop = () => undefined;

afterEach(() => vi.restoreAllMocks());

describe("the vendor's category filter", () => {
  it("offers every level of the tree", async () => {
    await expectWholeCategoryTree(
      <ProductsTableHeader
        search=""
        onSearchChange={noop}
        categoryId="leaf"
        onCategoryChange={noop}
      />,
      LABELS.category,
    );
  });

  it("lists a department's subcategory products too", async () => {
    const get = vi.spyOn(apiClient, "getWithResponse").mockResolvedValue({
      success: true,
      data: [],
      meta: { pagination: {} },
    } as never);
    await vendorApi.products("v1", 1, { categoryId: "dept" });
    expect(get.mock.calls[0]![0]).toContain("includeDescendants=true");
    await vendorApi.products("v1", 1, {});
    expect(get.mock.calls[1]![0]).not.toContain("includeDescendants");
  });
});
