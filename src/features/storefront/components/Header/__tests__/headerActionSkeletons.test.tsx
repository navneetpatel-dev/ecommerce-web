import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { StorefrontActionButtons } from "../StorefrontActionButtons.component";
import {
  AccountMenuSkeleton,
  DesktopPrimaryNavSkeleton,
  HeaderMenuButtonSkeleton,
  HeaderSearchButtonSkeleton,
} from "../HeaderActionSkeletons.component";
import { MobileTabBar } from "@/shared/components/layout/MobileTabBar.component";
import type { CurrentUser } from "@/shared/api/types";
import { ACCOUNT_TRIGGER_BOX } from "../../../utils/header/headerShared";

const baseProps = {
  cartItemCount: 3,
  wishlistItemCount: 2,
  walletBalance: 620,
  onOpenCart: vi.fn(),
  onOpenMobileSearch: vi.fn(),
};

describe("StorefrontActionButtons loading state", () => {
  it("renders the icon buttons with their counts once loaded", () => {
    render(<StorefrontActionButtons {...baseProps} />);

    expect(screen.getByLabelText("Cart, 3")).toBeInTheDocument();
    expect(screen.getByLabelText("Wishlist, 2")).toBeInTheDocument();
  });

  it("hides the count-backed buttons while the counts are still resolving", () => {
    render(<StorefrontActionButtons {...baseProps} isLoading />);

    // Placeholders stand in so badges do not pop in from zero.
    expect(screen.queryByLabelText("Cart, 3")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Wishlist, 2")).not.toBeInTheDocument();
  });

  it("keeps the search button, which needs no data", () => {
    render(<StorefrontActionButtons {...baseProps} isLoading />);

    expect(screen.getByLabelText("Search")).toBeInTheDocument();
  });
});

describe("AccountMenuSkeleton", () => {
  it("uses the same box as the real trigger so the navbar does not shift", () => {
    const { container } = render(<AccountMenuSkeleton />);
    const box = container.firstElementChild as HTMLElement;

    // Geometry comes from the shared constant, never hand-copied.
    for (const cls of ACCOUNT_TRIGGER_BOX.split(" ")) {
      expect(box.className).toContain(cls);
    }
  });

  it("reserves the chevron slot the pill shows from sm up", () => {
    const { container } = render(<AccountMenuSkeleton />);
    expect(container.querySelector(".sm\\:block")).not.toBeNull();
  });
});

describe("DesktopPrimaryNavSkeleton", () => {
  const primaryLinks = [
    { href: "/products", label: "Shop" },
    { href: "/products?sort=newest", label: "New Arrivals" },
    { href: "/products?sort=rating", label: "Top Rated" },
  ] as const;

  it("reserves each link's real width by rendering its label invisibly", () => {
    render(<DesktopPrimaryNavSkeleton primaryLinks={primaryLinks} />);

    // Present in the DOM for width, hidden from the accessibility tree.
    for (const link of primaryLinks) {
      expect(screen.getByText(link.label)).toBeInTheDocument();
    }
  });

  it("hides the placeholder nav from assistive tech", () => {
    render(<DesktopPrimaryNavSkeleton primaryLinks={primaryLinks} />);
    const nav = screen.getByTestId("primary-nav-skeleton");

    expect(nav).toHaveAttribute("aria-hidden", "true");
  });
});

describe("responsive skeleton coverage", () => {
  it("shows the hamburger placeholder only below xl, like the button it replaces", () => {
    const { container } = render(<HeaderMenuButtonSkeleton />);
    const box = container.firstElementChild as HTMLElement;

    expect(box.className).toContain("xl:hidden");
    expect(box.className).toContain("max-sm:h-9");
  });

  it("shows the search placeholder below md, like its button", () => {
    const { container } = render(<HeaderSearchButtonSkeleton />);
    const box = container.firstElementChild as HTMLElement;

    expect(box.className).toContain("md:hidden");
  });

  it("skeletons the search bar itself at xl and up", () => {
    const { container } = render(
      <DesktopPrimaryNavSkeleton primaryLinks={[]} />,
    );
    const searchSlot = container.querySelector(".max-w-xl");

    expect(searchSlot).not.toBeNull();
    expect(searchSlot?.querySelector(".rounded-full")).not.toBeNull();
  });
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

  it("replaces the session-dependent tabs while loading", () => {
    render(<MobileTabBar {...tabProps} isLoading />);

    expect(screen.queryByLabelText("Cart, 4")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Wishlist, 2")).not.toBeInTheDocument();
    // Home is valid for everyone, so it stays usable throughout.
    expect(screen.getByText("Home")).toBeInTheDocument();
  });
});
