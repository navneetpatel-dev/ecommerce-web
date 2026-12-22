import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { WalletTransactionDetails } from "./WalletTransactionDetails.component";

describe("wallet transaction details", () => {
  it("identifies an expiry debit separately from checkout", () => {
    render(
      <WalletTransactionDetails
        onOpenChange={vi.fn()}
        transaction={{
          id: "expiry",
          type: "DEBIT",
          amount: 42,
          balanceAfter: 338.66,
          referenceType: "EXPIRY",
          referenceId: null,
          description: "Promotional points expired",
          createdAt: "2026-12-22T10:00:00Z",
        }}
      />,
    );
    const dialog = within(screen.getByRole("dialog"));
    expect(dialog.getByText("Points expiry")).toBeVisible();
    expect(dialog.queryByText("Checkout payment")).toBeNull();
  });

  it("uses wallet points and preserves the customer-facing description", () => {
    render(
      <WalletTransactionDetails
        onOpenChange={vi.fn()}
        transaction={{
          id: "private-ledger-id",
          type: "CREDIT",
          amount: 37.5,
          balanceAfter: 50,
          referenceType: "CASHBACK",
          referenceId: "private-reference",
          description:
            "Points credited for order #12345678-aaaa-bbbb-cccc-123456789abc",
          createdAt: "2026-12-03T10:00:00Z",
        }}
      />,
    );
    const dialog = within(screen.getByRole("dialog"));
    expect(dialog.getByText("+37.50 pts")).toBeVisible();
    expect(dialog.getByText("50.00 pts")).toBeVisible();
    expect(dialog.getByText("Points credited for order")).toBeVisible();
    expect(
      dialog.queryByText(/12345678|private-reference/),
    ).not.toBeInTheDocument();
  });
});
