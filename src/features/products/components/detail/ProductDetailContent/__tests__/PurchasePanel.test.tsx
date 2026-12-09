import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PurchasePanel } from "../PurchasePanel.component";

vi.mock("@/features/stockAlerts", () => ({
  NotifyMeButton: ({ variantId }: { variantId: string | null }) => (
    <button type="button">Notify me {variantId}</button>
  ),
}));
vi.mock("../../../delivery-check/ProductDeliveryCheck.component", () => ({
  ProductDeliveryCheck: () => null,
}));
vi.mock("@/shared/containers/system/ShareButtonContainer.container", () => ({
  ShareButtonContainer: () => null,
}));

const base = {
  productId: "p1",
  vendorId: "v1",
  needsOptionSelection: false,
  variantUnavailable: false,
  onDeliveryBlockedChange: vi.fn(),
  addToCartHint: "",
  addToCartLabel: "Add to cart",
  isWishlisted: false,
  onToggleWishlist: vi.fn(),
  productName: "Tee",
  productUrl: "http://localhost/products/tee",
};

describe("PurchasePanel", () => {
  it("offers Notify me and no Add button for a sold-out choice", () => {
    render(
      <PurchasePanel
        {...base}
        variantId="l-red"
        canAddToCart={false}
        displayStock={0}
        addDisabled
        isSoldOut
      />,
    );
    expect(
      screen.getByRole("button", { name: /Notify me l-red/ }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Add to cart" }),
    ).not.toBeInTheDocument();
  });

  it("switches between Add to cart and the cart counter", async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();
    const onChange = vi.fn();
    const props = {
      ...base,
      variantId: "m-red",
      canAddToCart: true,
      displayStock: 4,
      addDisabled: false,
      isSoldOut: false,
      onAddToCart,
    };
    const { rerender } = render(<PurchasePanel {...props} />);

    expect(
      screen.queryByRole("button", { name: "Increase quantity" }),
    ).toBeNull();
    await user.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(onAddToCart).toHaveBeenCalledTimes(1);

    rerender(
      <PurchasePanel
        {...props}
        cartControl={{ quantity: 1, max: 4, disabled: false, onChange }}
      />,
    );
    expect(screen.queryByRole("button", { name: "Add to cart" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Decrease quantity" }));
    expect(onChange).toHaveBeenCalledExactlyOnceWith(0);

    rerender(<PurchasePanel {...props} />);
    expect(screen.getByRole("button", { name: "Add to cart" })).toBeEnabled();
  });
});
