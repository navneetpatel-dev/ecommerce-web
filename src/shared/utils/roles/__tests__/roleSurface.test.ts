import { describe, expect, it } from "vitest";
import { ROLES } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import {
  homePathForContext,
  isPathAllowedForRole,
  postAuthPath,
} from "../roleSurface";

describe("roleSurface isolation", () => {
  it("blocks SUPER_ADMIN and VENDOR_OWNER from all storefront routes", () => {
    const storefrontPaths = [
      PATHS.home,
      "/products",
      "/products/sample-item",
      "/categories",
      "/vendors",
      "/cart",
      "/checkout",
      "/orders",
      "/orders/tracking",
      "/wishlist",
      "/wallet",
      "/about",
      "/privacy",
    ];

    for (const path of storefrontPaths) {
      expect(isPathAllowedForRole(path, ROLES.SUPER_ADMIN, true)).toBe(false);
      expect(isPathAllowedForRole(path, ROLES.VENDOR_OWNER, true)).toBe(false);
      expect(isPathAllowedForRole(path, ROLES.CUSTOMER, true)).toBe(true);
      expect(isPathAllowedForRole(path, null, false)).toBe(true);
    }
  });

  it("ignores storefront redirects in postAuthPath for workspace roles", () => {
    expect(postAuthPath(ROLES.SUPER_ADMIN, "/products/item-1")).toBe(
      PATHS.admin.root,
    );
    expect(postAuthPath(ROLES.VENDOR_OWNER, "/cart")).toBe(
      PATHS.vendor.analytics,
    );
    expect(
      postAuthPath(ROLES.VENDOR_OWNER, PATHS.vendor.analytics, "PENDING"),
    ).toBe(PATHS.vendor.shopSettings);
    expect(
      postAuthPath(ROLES.VENDOR_OWNER, PATHS.vendor.analytics, "APPROVED"),
    ).toBe(PATHS.vendor.analytics);
    expect(postAuthPath(ROLES.CUSTOMER, "/cart")).toBe("/cart");
  });

  it("routes unapproved vendors to shopSettings in homePathForContext", () => {
    expect(
      homePathForContext(
        ROLES.VENDOR_OWNER,
        PATHS.vendor.shopSettings,
        "PENDING",
      ),
    ).toBe(PATHS.vendor.shopSettings);
    expect(
      homePathForContext(
        ROLES.VENDOR_OWNER,
        PATHS.vendor.shopSettings,
        "APPROVED",
      ),
    ).toBe(PATHS.vendor.analytics);
  });
});
