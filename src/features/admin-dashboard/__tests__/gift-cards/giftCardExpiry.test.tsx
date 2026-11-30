import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import { ExtendGiftCardExpiryAction } from "../../components/gift-cards/ExtendGiftCardExpiryAction.component";
import { IssueGiftCardDialog } from "../../components/gift-cards/IssueGiftCardDialog.component";

const { issue, adminCheckout } = vi.hoisted(() => ({
  issue: vi.fn(),
  adminCheckout: vi.fn(),
}));

vi.mock(
  "@/features/giftCards/api/gift-cards/giftCards.api",
  async (importOriginal) => {
    const actual =
      await importOriginal<
        typeof import("@/features/giftCards/api/gift-cards/giftCards.api")
      >();
    return {
      ...actual,
      giftCardsApi: { ...actual.giftCardsApi, adminIssue: adminCheckout },
    };
  },
);

vi.mock(
  "@/features/giftCards/api/gift-cards/giftCards.queries",
  async (importOriginal) => ({
    ...(await importOriginal<
      typeof import("@/features/giftCards/api/gift-cards/giftCards.queries")
    >()),
    useGiftCardConfig: () => ({ minAmountInr: 100, maxAmountInr: 10_000 }),
  }),
);

vi.mock("@/features/giftCards/hooks/purchase/useGiftCardPurchase.hook", () => ({
  useGiftCardPurchase: (checkout: unknown) => {
    if (checkout !== adminCheckout)
      throw new Error("Expected the admin checkout");
    return {
      purchase: issue,
      isBusy: false,
      error: null,
      fieldErrors: {},
      clearFieldError: vi.fn(),
      reset: vi.fn(),
    };
  },
}));

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-11-20T12:00:00Z"));
  issue.mockReset().mockResolvedValue(true);
});

afterEach(() => vi.useRealTimers());

describe("gift card expiry calendars", () => {
  it("disables the current expiry day and earlier dates, then sends the selected later day", async () => {
    const user = userEvent.setup();
    const onExtend = vi.fn().mockResolvedValue(undefined);
    render(
      <ExtendGiftCardExpiryAction
        cardId="gc1"
        code="GIFT"
        expiresAt="2026-11-25T05:30:00Z"
        onExtend={onExtend}
      />,
    );
    await user.click(
      screen.getByRole("button", { name: LABELS.giftCardExtendExpiry }),
    );
    const confirm = screen.getByRole("button", {
      name: LABELS.giftCardUpdateExpiry,
    });
    expect(confirm).toBeDisabled();
    await user.type(screen.getByRole("textbox"), "Support request");
    expect(confirm).toBeDisabled();

    await user.click(
      screen.getByRole("button", { name: LABELS.giftCardNewExpiry }),
    );
    expect(screen.getByRole("button", { name: "24" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "25" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "26" }));
    const ready = screen.getByRole("button", {
      name: LABELS.giftCardUpdateExpiry,
    });
    expect(ready).toBeEnabled();
    await user.click(ready);

    expect(onExtend).toHaveBeenCalledExactlyOnceWith(
      "gc1",
      "2026-11-26",
      "Support request",
    );
  });

  it.each([false, true])(
    "issues with no expiry or the chosen calendar date (set: %s)",
    async (withDate) => {
      const user = userEvent.setup();
      render(<IssueGiftCardDialog />);
      await user.click(
        screen.getByRole("button", { name: LABELS.issueGiftCard }),
      );
      await user.type(
        screen.getByRole("textbox", { name: LABELS.giftCardRecipientEmail }),
        "gift@example.com",
      );

      const expiry = screen.getByRole("button", {
        name: LABELS.giftCardOptionalExpiry,
      });
      expect(expiry).toHaveTextContent(LABELS.giftCardNoExpiry);
      await user.click(expiry);
      expect(screen.getByRole("button", { name: "18" })).toBeDisabled();
      await user.click(screen.getByRole("button", { name: "24" }));
      if (!withDate)
        await user.click(
          screen.getByRole("button", { name: LABELS.giftCardClearExpiry }),
        );

      const buttons = screen.getAllByRole("button", {
        name: LABELS.issueGiftCard,
      });
      await user.click(buttons.at(-1)!);
      expect(issue).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({
          recipientEmail: "gift@example.com",
          expiresAt: withDate ? "2026-11-24" : null,
        }),
      );
    },
  );
});
