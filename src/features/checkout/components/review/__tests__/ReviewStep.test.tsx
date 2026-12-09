import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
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
