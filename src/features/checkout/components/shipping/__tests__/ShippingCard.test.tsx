import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ShippingCardContainer } from "../../../containers/shipping/ShippingCardContainer.container";

vi.mock("../../../api/checkout/checkout.queries", () => ({
  useShippingRates: () => ({
    data: [
      {
        method: "STANDARD",
        cost: 50,
        shippingDisplayKey: "PAID",
        estimatedDays: 4,
      },
      {
        method: "EXPRESS",
        cost: 99,
        shippingDisplayKey: "PAID",
        estimatedDays: 2,
      },
    ],
    isLoading: false,
    isError: false,
  }),
}));

const vendor = {
  id: "vendor-1",
  businessName: "Seller",
  slug: "seller",
  logoUrl: null,
};
const onSelect = vi.fn();
const card = (
  selected: string,
  quotedCharge?: React.ComponentProps<
    typeof ShippingCardContainer
  >["quotedCharge"],
) => (
  <ShippingCardContainer
    vendorId={vendor.id}
    vendor={vendor}
    pincode="560001"
    selected={selected}
    quotedCharge={quotedCharge}
    onSelect={onSelect}
  />
);

describe("ShippingCard", () => {
  it("shows the selected vendor's final shipping charge and labels the other rate as an estimate", () => {
    render(card("STANDARD", { shippingCost: 0, shippingDisplayKey: "FREE" }));
    const standard = screen.getByRole("button", {
      name: /Standard/,
      pressed: true,
    });
    expect(within(standard).getByText("Free")).toBeInTheDocument();
    expect(standard).not.toHaveTextContent("50");
    expect(
      screen.getByRole("button", { name: /Express/, pressed: false }),
    ).toHaveTextContent(/Est\. ₹99/);
  });

  it("waits for the new quote before replacing the selected method's charge", () => {
    const { rerender } = render(
      card("STANDARD", { shippingCost: 0, shippingDisplayKey: "FREE" }),
    );
    rerender(card("EXPRESS"));
    expect(
      screen.getByRole("button", { name: /Express/, pressed: true }),
    ).toHaveTextContent("Price pending");
    expect(screen.queryByText("Free")).not.toBeInTheDocument();
    rerender(card("EXPRESS", { shippingCost: 29, shippingDisplayKey: "PAID" }));
    expect(
      screen.getByRole("button", { name: /Express/, pressed: true }),
    ).toHaveTextContent(/₹29/);
  });
});
