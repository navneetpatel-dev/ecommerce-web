import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { scrollIntoViewIfHidden } from "@/shared/utils/dom/scrollIntoViewIfHidden";
import { CartDrawerOffers } from "../CartDrawerOffers.component";

vi.mock("@/features/cashback", () => ({
  useCartCashbackOffers: () => [{}],
  CashbackOfferDetailList: () => <p>Cashback details</p>,
}));

vi.mock("../../../hooks/offers/useCartSummaryOffers.hook", () => ({
  useCartSummaryOffers: () => ({
    categoryIds: [],
    couponProps: {
      couponInput: "",
      appliedCouponCode: null,
      eligible: [],
    },
  }),
}));

vi.mock("../../coupons/CartCouponSection.component", () => ({
  CartCouponSection: () => <p>Offer details</p>,
}));

vi.mock("@/shared/utils/dom/scrollIntoViewIfHidden", () => ({
  scrollIntoViewIfHidden: vi.fn(),
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it("reveals each opened section after the accordion finishes resizing", async () => {
  const { container } = render(<CartDrawerOffers />);
  const offers = screen.getByRole("button", { name: "Available offers" });
  const cashback = screen.getByRole("button", { name: "Cashback offers (1)" });
  const itemFor = (trigger: HTMLElement) =>
    trigger.closest("h3")?.parentElement;

  fireEvent.click(offers);
  const content = container.querySelector(
    "[data-cart-offer-content][data-state=open]",
  );
  let finishOpening = () => {};
  const finished = new Promise<void>((resolve) => {
    finishOpening = resolve;
  });
  const getAnimations = vi.fn(() => [{ finished }]);
  Object.defineProperty(content, "getAnimations", { value: getAnimations });

  await waitFor(() => expect(getAnimations).toHaveBeenCalled());
  expect(scrollIntoViewIfHidden).not.toHaveBeenCalled();
  await act(async () => finishOpening());
  expect(scrollIntoViewIfHidden).toHaveBeenLastCalledWith(itemFor(offers));

  fireEvent.click(cashback);
  await waitFor(() =>
    expect(scrollIntoViewIfHidden).toHaveBeenLastCalledWith(itemFor(cashback)),
  );
  expect(offers).toHaveAttribute("aria-expanded", "false");
  expect(cashback).toHaveAttribute("aria-expanded", "true");
});

it("scrolls mobile cashback as it grows without a second scroll on completion", async () => {
  let onResize = () => {};
  const observe = vi.fn();
  const disconnect = vi.fn();
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  vi.stubGlobal("ResizeObserver", function (callback: () => void) {
    onResize = callback;
    return { observe, disconnect };
  });

  const { container } = render(
    <div data-cart-summary-details>
      <CartDrawerOffers />
    </div>,
  );
  const summary = container.querySelector<HTMLElement>(
    "[data-cart-summary-details]",
  )!;
  Object.defineProperty(summary, "clientHeight", { value: 100 });
  vi.spyOn(summary, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 300, 100),
  );

  fireEvent.click(screen.getByRole("button", { name: "Cashback offers (1)" }));
  const content = summary.querySelector(
    "[data-cart-offer-content][data-state=open]",
  )!;
  const item = content.parentElement!;
  let itemHeight = 70;
  vi.spyOn(item, "getBoundingClientRect").mockImplementation(
    () => new DOMRect(0, 20 - summary.scrollTop, 300, itemHeight),
  );

  let finishOpening = () => {};
  const finished = new Promise<void>((resolve) => {
    finishOpening = resolve;
  });
  Object.defineProperty(content, "getAnimations", {
    value: () => [{ finished }],
  });

  await waitFor(() => expect(observe).toHaveBeenCalledWith(item));
  onResize();
  expect(summary.scrollTop).toBe(0);
  itemHeight = 95;
  onResize();
  expect(summary.scrollTop).toBe(15);
  itemHeight = 100;
  onResize();
  expect(summary.scrollTop).toBe(20);

  await act(async () => finishOpening());
  expect(disconnect).toHaveBeenCalled();
  expect(summary.scrollTop).toBe(20);
  expect(scrollIntoViewIfHidden).not.toHaveBeenCalled();
});
