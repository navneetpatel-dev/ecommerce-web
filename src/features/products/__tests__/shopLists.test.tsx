import { categoriesApi } from "@/features/categories";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/shared/api/client/client";
import { productsApi, type ProductFilters } from "../api/listing/products.api";
import { useProductList } from "../api/listing/products.queries";

const reply = { data: [], meta: { pagination: {} } };
let paths: string[];

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

/** The query string the shop's product list asked the API for. */
async function shopRequest(filters: ProductFilters) {
  renderHook(() => useProductList(filters), { wrapper });
  await waitFor(() => expect(paths).toHaveLength(1));
  const [path, query] = paths[0]!.split("?");
  return { path, query: new URLSearchParams(query) };
}

describe("product lists", () => {
  beforeEach(() => {
    paths = [];
    vi.spyOn(apiClient, "getWithResponse").mockImplementation((path) => {
      paths.push(path);
      return Promise.resolve(reply as never);
    });
  });
  afterEach(() => vi.restoreAllMocks());

  it("asks for the shopper's view on every shop page, whoever is signed in", async () => {
    const { path, query } = await shopRequest({ vendorId: "v1" });
    expect(path).toBe("/api/products");
    expect(query.get("view")).toBe("shop");
  });

  it("leaves team screens, which call the API directly, seeing everything", async () => {
    await productsApi.list({ vendorId: "v1", status: "DRAFT" });
    expect(paths[0]).not.toContain("view=");
  });

  it("keeps the sort, rating and category filters while searching", async () => {
    const { path, query } = await shopRequest({
      search: "kettle",
      sort: "price_desc",
      rating: 4,
      categoryId: "c1",
      attrs: { colour: ["Red", "Blue"] },
    });
    expect(path).toBe("/api/search");
    expect(query.get("sort")).toBe("price_desc");
    expect(query.get("rating")).toBe("4");
    expect(query.getAll("colour")).toEqual(["Red", "Blue"]);
  });

  it("keeps commas inside choices for browse, search and facet-count requests", async () => {
    const attrs = { material: ["Cotton, Linen", "Silk"] };
    await productsApi.list({ categoryId: "c1", attrs });
    expect(
      new URLSearchParams(paths[0]!.split("?")[1]).getAll("material"),
    ).toEqual(attrs.material);
    paths = [];
    const search = await shopRequest({
      search: "shirt",
      categoryId: "c1",
      attrs,
    });
    expect(search.query.getAll("material")).toEqual(attrs.material);
    const get = vi.spyOn(apiClient, "get").mockResolvedValue({} as never);
    await categoriesApi.facets("c1", attrs);
    expect(
      new URLSearchParams(get.mock.calls[0]![0].split("?")[1]).getAll(
        "material",
      ),
    ).toEqual(attrs.material);
  });

  /** A shop page that called the API itself would show a seller their own drafts again. */
  it("lets only team screens call the product list directly", () => {
    const root = path.resolve(__dirname, "../..");
    const callers = (readdirSync(root, { recursive: true }) as string[])
      .filter((file) => /\.tsx?$/.test(file) && !file.includes("__tests__"))
      .filter((file) =>
        readFileSync(path.join(root, file), "utf8").includes(
          "productsApi.list(",
        ),
      )
      .filter((file) => !/^(admin-dashboard|vendor-dashboard)[\\/]/.test(file));
    expect(callers).toEqual([
      path.join("products", "api", "listing", "products.queries.ts"),
    ]);
  });

  it("drops the search-only sort once the search is cleared", async () => {
    const { query } = await shopRequest({ sort: "relevance" });
    expect(query.has("sort")).toBe(false);
  });
});
