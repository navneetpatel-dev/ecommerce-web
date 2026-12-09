import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { usePathname } from "next/navigation";
import { MobileTabBar } from "@/shared/components/layout/MobileTabBar.component";
import type { CurrentUser } from "@/shared/api/types";

vi.mock("next/navigation", () => ({ usePathname: vi.fn(() => "/") }));

afterEach(() => {
  vi.mocked(usePathname).mockReturnValue("/");
});

describe("MobileTabBar loading state", () => {
  const tabProps = {
    currentUser: null,
    onOpenCart: vi.fn(),
    cartItemCount: 4,
    wishlistItemCount: 2,
  };

  it("renders the real tabs once resolved", () => {
    render(<MobileTabBar {...tabProps} />);

    expect(screen.getByLabelText("Cart, 4")).toBeInTheDocument();
    expect(screen.getByLabelText("Wishlist, 2")).toBeInTheDocument();
  });

  it("shows the default avatar as the sign-in link for guests", () => {
    render(<MobileTabBar {...tabProps} />);

    const link = screen.getByRole("link", { name: "Log in" });
    expect(link).toHaveAttribute("href", "/login");
    expect(link.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(link).toHaveTextContent(/^$/);
  });

  it("uses the signed-in user's photo as the profile link", () => {
    const currentUser: CurrentUser = {
      id: "customer",
      name: "Example Customer",
      email: "customer@example.com",
      phone: null,
      role: "CUSTOMER",
      vendorId: null,
      emailVerified: true,
      avatarUrl: "/avatar.jpg",
    };
    const loadedImage = document.createElement("img");
    Object.defineProperties(loadedImage, {
      complete: { value: true },
      naturalWidth: { value: 32 },
    });
    const imageLoader = vi
      .spyOn(window, "Image")
      .mockImplementation(function () {
        return loadedImage;
      });

    try {
      render(<MobileTabBar {...tabProps} currentUser={currentUser} />);

      const link = screen.getByRole("link", { name: "Profile" });
      expect(link).toHaveAttribute("href", "/profile");
      expect(link.querySelector("img")).toHaveAttribute(
        "src",
        currentUser.avatarUrl,
      );
      expect(link).toHaveTextContent(/^$/);
    } finally {
      imageLoader.mockRestore();
    }
  });

  it.each([
    ["/wallet/cashback", "Profile"],
    ["/support/tickets/example", "Profile"],
    ["/wishlist", "Wishlist, 2"],
    ["/products", null],
  ])("marks the active tab for %s", (route, activeTab) => {
    vi.mocked(usePathname).mockReturnValue(route);
    const { container } = render(
      <MobileTabBar
        {...tabProps}
        currentUser={{
          id: "customer",
          name: "Example Customer",
          email: "customer@example.com",
          phone: null,
          role: "CUSTOMER",
          vendorId: null,
          emailVerified: true,
        }}
      />,
    );
    const activeLink = container.querySelector('[aria-current="page"]');
    if (activeTab) expect(activeLink).toHaveAccessibleName(activeTab);
    else expect(activeLink).toBeNull();
  });

  it("replaces the session-dependent tabs while loading", () => {
    render(<MobileTabBar {...tabProps} isLoading />);

    expect(screen.queryByLabelText("Cart, 4")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Wishlist, 2")).not.toBeInTheDocument();
    // Home is valid for everyone, so it stays usable throughout.
    expect(screen.getByText("Home")).toBeInTheDocument();
  });
});
