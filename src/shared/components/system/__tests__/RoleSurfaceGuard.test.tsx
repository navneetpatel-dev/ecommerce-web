import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ROLES } from "@/shared/constants/labels";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { RoleSurfaceGuard } from "../RoleSurfaceGuard.component";

let mockPathname = "/";
const replace = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({ replace }),
}));

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient();
  return render(
    <QueryClientProvider client={client}>{ui}</QueryClientProvider>,
  );
}

describe("RoleSurfaceGuard marketplace isolation", () => {
  it("renders custom Super Admin restriction view on storefront routes", () => {
    mockPathname = "/";
    useAuthStore.setState({
      authBootstrapped: true,
      accessToken: "token-sa",
      currentUser: {
        id: "sa-1",
        name: "Platform Admin",
        email: "admin@marketplace.local",
        role: ROLES.SUPER_ADMIN,
      } as never,
    });

    renderWithQuery(
      <RoleSurfaceGuard>
        <div>Storefront Home</div>
      </RoleSurfaceGuard>,
    );

    expect(screen.queryByText("Storefront Home")).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /super admin accounts cannot shop on marketplace/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("admin@marketplace.local")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /go to admin panel/i }),
    ).toHaveAttribute("href", "/admin");
    expect(
      screen.getByRole("button", {
        name: /sign out & create customer account/i,
      }),
    ).toBeInTheDocument();
  });

  it("renders custom Vendor restriction view on storefront routes", () => {
    mockPathname = "/products/widget";
    useAuthStore.setState({
      authBootstrapped: true,
      accessToken: "token-v",
      currentUser: {
        id: "v-1",
        name: "Brass Studio",
        email: "seller@brass.local",
        role: ROLES.VENDOR_OWNER,
      } as never,
    });

    renderWithQuery(
      <RoleSurfaceGuard>
        <div>Product Detail</div>
      </RoleSurfaceGuard>,
    );

    expect(screen.queryByText("Product Detail")).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /vendor accounts cannot shop on marketplace/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("seller@brass.local")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /go to vendor dashboard/i }),
    ).toHaveAttribute("href", "/vendor/dashboard/analytics");
  });
});
