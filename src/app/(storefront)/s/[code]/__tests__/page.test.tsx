import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const fetchShortLink = vi.fn();

vi.mock("@/shared/utils/sharing/shortLink", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@/shared/utils/sharing/shortLink")>();
  return { ...actual, fetchShortLink: (code: string) => fetchShortLink(code) };
});
vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NOT_FOUND");
  },
}));

import ShortLinkPreviewPage from "../page";

async function render(targetUrl: string) {
  fetchShortLink.mockResolvedValue({
    code: "abc",
    targetUrl,
    shortUrl: "https://shop.example/s/abc",
    resourceType: "PRODUCT",
    metadata: { name: "Shirt", price: 100, imageUrl: "/icon-192.png" },
  });
  const element = await ShortLinkPreviewPage({
    params: Promise.resolve({ code: "abc" }),
  });
  return renderToStaticMarkup(element);
}

describe("short-link preview page", () => {
  beforeEach(() => fetchShortLink.mockReset());

  it("offers an image preview and a link to the product", async () => {
    const html = await render("/products/blue-shirt");
    expect(html).toContain('aria-label="View larger image"');
    expect(html).toContain('href="/products/blue-shirt"');
    expect(html).toContain("Continue to product");
    expect(html).not.toMatch(/window\.location|http-equiv="refresh"/i);
  });

  it.each(["//evil.com", "/\\evil.com", "///evil.com"])(
    "regression: a poisoned target %j never leaves the site",
    async (evil) => {
      const html = await render(evil);
      expect(html).toContain('href="/"');
      expect(html).not.toContain("evil.com");
    },
  );

  it("renders a javascript: target as a same-site path", async () => {
    const html = await render("javascript:alert(1)");
    expect(html).toContain('href="/javascript:alert(1)"');
  });

  it("encodes markup in the destination path", async () => {
    const html = await render("/</script><script>alert(1)</script>");
    expect(html).toContain(
      'href="/%3C/script%3E%3Cscript%3Ealert(1)%3C/script%3E"',
    );
    expect(html).not.toContain("<script");
  });
});
