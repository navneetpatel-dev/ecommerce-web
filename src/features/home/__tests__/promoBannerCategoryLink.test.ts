import { describe, expect, it } from "vitest";
import type { PromoBanner } from "@/shared/api/types";
import { resolvePromoBannerHref } from "../utils/promo-banners/promoBanner";

const banner = {
  id: "b1",
  title: "Pans",
  imageUrl: "https://example.invalid/b.jpg",
  linkType: "CATEGORY",
  linkTargetId: "c1",
  linkUrl: null,
  linkSlug: "frying-pans",
  linkPath: "home/frying-pans",
} as PromoBanner;

describe("a banner for a subcategory", () => {
  it("links to the full path", () => {
    expect(resolvePromoBannerHref(banner)).toBe("/category/home/frying-pans");
  });

  it("falls back to the category index when there is no page to open", () => {
    expect(resolvePromoBannerHref({ ...banner, linkPath: null })).toBe(
      "/categories",
    );
  });
});
