import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import type { CheckoutQuote } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { ReviewStep } from "../ReviewStep.component";

it("offers both Back to payment and the shipping shortcut when the quote fails", () => {
  const onBack = vi.fn();
  const onFixDelivery = vi.fn();
  render(
    <ReviewStep
      quote={null}
      isQuoteError
      isPending={false}
      onPlaceOrder={vi.fn()}
      onBack={onBack}
      onFixDelivery={onFixDelivery}
    />,
  );

  const back = screen.getByRole("button", { name: LABELS.backToPayment });
  const placeOrder = screen.getByRole("button", { name: LABELS.placeOrder });
  expect(back.closest("[data-sticky-purchase-bar]")).toContainElement(
    placeOrder,
  );
  expect(placeOrder).toBeDisabled();
  fireEvent.click(back);
  fireEvent.click(screen.getByRole("button", { name: LABELS.backToShipping }));
  expect(onBack).toHaveBeenCalledTimes(1);
  expect(onFixDelivery).toHaveBeenCalledTimes(1);
});

it("says when the amount is due for COD and online payment", () => {
  const quote: CheckoutQuote = {
    vendorBreakdowns: [],
    grandTotal: 500,
    amountDue: 500,
    cashbackAmount: 50,
    walletBalance: 0,
    walletAmountToUse: 0,
    appliedCoupon: null,
    orderTotals: {
      merchandiseSubtotal: 500,
      shippingTotal: 0,
      shippingDisplayKey: "FREE",
      taxTotal: 0,
      cgst: 0,
      sgst: 0,
      igst: 0,
      discountTotal: 0,
      taxDisplayKey: "GST",
    },
  };
  const props = {
    quote,
    isPending: false,
    onPlaceOrder: vi.fn(),
    onBack: vi.fn(),
  };
  const { rerender } = render(<ReviewStep {...props} cashOnDelivery />);

  expect(screen.getByText("Due on delivery")).toBeVisible();
  expect(screen.getByText(/pay ₹500\.00 on delivery/i)).toBeVisible();
  expect(screen.queryByText(/pay ₹500\.00 now/i)).toBeNull();

  rerender(<ReviewStep {...props} />);
  expect(screen.getByText("Due today")).toBeVisible();
  expect(screen.getByText(/pay ₹500\.00 now/i)).toBeVisible();

  rerender(
    <ReviewStep
      {...props}
      quote={{
        ...quote,
        amountDue: 0,
        walletBalance: 500,
        walletAmountToUse: 500,
      }}
    />,
  );
  expect(
    screen.getByText(/earn ₹50\.00 cashback after delivery/i),
  ).toBeVisible();
  expect(screen.queryByText(/pay ₹0\.00 now/i)).toBeNull();
});
