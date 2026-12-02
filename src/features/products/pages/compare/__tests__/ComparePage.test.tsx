import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ProductDetail } from "@/shared/api/types";
import { ComparePage } from "../ComparePage.page";
import { useCompareStore } from "../../../stores/compare/compare.store";
import { productsApi } from "../../../api/listing/products.api";
import { ApiError } from "@/shared/types/apiError.types";
vi.mock("../../../api/listing/products.api", () => ({
  productsApi: { publicDetail: vi.fn() },
}));
const product = (id: string) =>
  ({
    id,
    slug: `product-${id}`,
    name: `Product ${id}`,
    basePrice: 200,
    displayPrice: 236,
    avgRating: 4.5,
    reviewCount: 12,
    imageUrl: "",
    stock: 5,
    vendor: { id: "v1", businessName: "Vendor", slug: "vendor", logoUrl: null },
  }) as ProductDetail;
const draw = () =>
  render(
    <QueryClientProvider
      client={
        new QueryClient({ defaultOptions: { queries: { retry: false } } })
      }
    >
      <ComparePage />
    </QueryClientProvider>,
  );
describe("ComparePage fresh public products", () => {
  beforeEach(() => {
    useCompareStore.setState({ mode: false, products: [] });
    window.sessionStorage.clear();
    vi.mocked(productsApi.publicDetail).mockImplementation(async (id) =>
      product(id),
    );
  });
  it("shows the empty state until two products are selected", async () => {
    useCompareStore.setState({ products: [product("a")] });
    draw();
    expect(
      await screen.findByText("Nothing to compare yet"),
    ).toBeInTheDocument();
  });
  it("fetches current details instead of showing saved prices", async () => {
    useCompareStore.setState({
      products: [
        { ...product("a"), basePrice: 100 },
        { ...product("b"), basePrice: 100 },
      ],
    });
    draw();
    expect(await screen.findByText("Product a")).toBeInTheDocument();
    expect(screen.getByText("Product b")).toBeInTheDocument();
    expect(productsApi.publicDetail).toHaveBeenCalledWith("a");
  });
  it("reports products removed from the public catalog", async () => {
    useCompareStore.setState({ products: [product("a"), product("b")] });
    vi.mocked(productsApi.publicDetail).mockRejectedValue(
      new ApiError("NOT_FOUND", "Gone"),
    );
    draw();
    expect(
      await screen.findByText(/2 selected products are no longer available/),
    ).toBeInTheDocument();
  });
});
