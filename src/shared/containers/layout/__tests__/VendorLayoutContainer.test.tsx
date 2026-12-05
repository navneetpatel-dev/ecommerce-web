import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { CurrentUser } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { PATHS } from "@/shared/constants/paths/paths";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { VendorLayoutContainer } from "../VendorLayoutContainer.container";

let mockPath = "/vendor/dashboard/orders";
const replace = vi.fn();
vi.mock("next/navigation", () => ({
  usePathname: () => mockPath,
  useRouter: () => ({ replace }),
}));

function signIn(
  role: CurrentUser["role"],
  permissions: string[],
  vendorId: string | null,
  vendorStatus?: string | null,
) {
  useAuthStore.setState({
    accessToken: "t",
    currentUser: {
      id: "u1",
      email: "u@example.com",
      name: "U",
      phone: null,
      role,
      permissions,
      vendorId,
      vendorStatus,
      emailVerified: true,
    },
  });
}

function renderAt(path: string) {
  mockPath = path;
  render(
    <VendorLayoutContainer renderHeader={() => <header />}>
      <div>PAGE BODY</div>
    </VendorLayoutContainer>,
  );
}

const denied = () => screen.queryByText(LABELS.accessDeniedHeading);
const body = () => screen.queryByText("PAGE BODY");

beforeEach(() => {
  replace.mockReset();
  useAuthStore.setState({ accessToken: null, currentUser: null });
});

describe("VendorLayoutContainer access", () => {
  it("renders the page for a vendor owner", () => {
    signIn("VENDOR_OWNER", ["suborder.manage", "payout.view"], "v1");
    renderAt(PATHS.vendor.orders);
    expect(body()).toBeInTheDocument();
    expect(denied()).not.toBeInTheDocument();
  });

  it.each([PATHS.vendor.orders, PATHS.vendor.coupons])(
    "blocks the Super Admin, who has no store, from %s even by direct URL",
    (path) => {
      signIn("SUPER_ADMIN", [], null);
      renderAt(path);
      expect(denied()).toBeInTheDocument();
      expect(body()).not.toBeInTheDocument();
    },
  );

  it.each([
    PATHS.vendor.orders,
    PATHS.vendor.products,
    PATHS.vendor.reports,
    PATHS.vendor.coupons,
    PATHS.vendor.shopSettings,
  ])("lets the vendor open %s", (path) => {
    signIn(
      "VENDOR_OWNER",
      ["product.create", "product.update", "suborder.manage", "payout.view"],
      "v1",
    );
    renderAt(path);
    expect(body()).toBeInTheDocument();
    expect(denied()).not.toBeInTheDocument();
  });

  it("blocks a vendor-side page whose permission is missing", () => {
    signIn("VENDOR_OWNER", ["suborder.manage"], "v1");
    renderAt(PATHS.vendor.shopSettings);
    expect(denied()).toBeInTheDocument();
    expect(body()).not.toBeInTheDocument();
  });

  it("keeps the vendor profile page reachable for any signed-in user", () => {
    signIn("CUSTOMER", [], null);
    renderAt(PATHS.vendor.profile);
    expect(body()).toBeInTheDocument();
  });

  it("redirects unapproved vendor from other dashboard routes to Shop Settings", () => {
    signIn("VENDOR_OWNER", ["suborder.manage", "payout.view"], "v1", "PENDING");
    renderAt(PATHS.vendor.orders);
    expect(replace).toHaveBeenCalledWith(PATHS.vendor.shopSettings);
    expect(body()).not.toBeInTheDocument();
  });

  it("shows approval status banner on Shop Settings when PENDING", () => {
    signIn("VENDOR_OWNER", ["payout.view"], "v1", "PENDING");
    renderAt(PATHS.vendor.shopSettings);
    expect(body()).toBeInTheDocument();
    expect(
      screen.getByText(/store approval pending — complete your kyc/i),
    ).toBeInTheDocument();
  });

  it("shows rejected banner with reason when REJECTED", () => {
    signIn("VENDOR_OWNER", ["payout.view"], "v1", "REJECTED");
    renderAt(PATHS.vendor.shopSettings);
    expect(
      screen.getByText(/store application needs attention/i),
    ).toBeInTheDocument();
  });

  it("shows suspended banner when SUSPENDED", () => {
    signIn("VENDOR_OWNER", ["payout.view"], "v1", "SUSPENDED");
    renderAt(PATHS.vendor.shopSettings);
    expect(
      screen.getByText(/your store is currently suspended/i),
    ).toBeInTheDocument();
  });
});
