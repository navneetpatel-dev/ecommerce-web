import { afterEach, expect, it, vi } from "vitest";
import {
  getRecentlyViewedProducts,
  trackRecentlyViewed,
} from "./recently-viewed";

const product = {
  id: "p",
  slug: "cup",
  name: "Cup",
  basePrice: 10,
  avgRating: 0,
  reviewCount: 0,
  imageUrl: "",
  stock: 1,
  vendor: { id: "v", businessName: "Store", slug: "store", logoUrl: null },
};

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

it("keeps the product page working when browser storage is full", () => {
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Full", "QuotaExceededError");
  });
  expect(() => trackRecentlyViewed(product)).not.toThrow();
});

it("ignores invalid history and stores a repeat view once", () => {
  localStorage.setItem("recently-viewed-products", '{"old":true}');
  expect(getRecentlyViewedProducts()).toEqual([]);
  trackRecentlyViewed(product);
  trackRecentlyViewed(product);
  expect(getRecentlyViewedProducts().map((item) => item.id)).toEqual(["p"]);
});
