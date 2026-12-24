import { useState } from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import { CommissionLedgerTable } from "../../commission/CommissionLedgerTable.component";
import { InlineTableCardActions } from "@/shared/components/DataTable/InlineTableCardActions.component";
import { TableRowActions } from "@/shared/components/DataTable/TableRowActions.component";
import { CommissionInvoiceActions } from "../../commission/CommissionInvoicesTable/CommissionInvoiceActions.component";
import { VendorReturnRestockAction } from "../../returns/VendorReturnsTable/VendorReturnRestockAction.component";
import { VendorOrdersTable } from "../VendorOrdersTable.component";
import type { VendorReturnRowViewModel } from "../../../hooks/returns/useVendorReturnsTablePresentation.hook";

vi.mock("@/shared/components/DataTable/TableScrollShell.component", () => ({
  TableScrollShell: ({
    children,
    desktopOnly,
  }: {
    children: React.ReactNode;
    desktopOnly?: boolean;
  }) => (desktopOnly ? null : children),
}));

type User = ReturnType<typeof userEvent.setup>;

async function openMenu(user: User) {
  await user.click(screen.getByRole("button", { name: "More actions" }));
  return screen.getByRole("dialog", { name: "More actions" });
}

describe("vendor row menus", () => {
  it("downloads a commission invoice from the menu", async () => {
    const user = userEvent.setup();
    const onDownload = vi.fn();
    const invoice = {
      id: "i1",
      number: "INV-1",
      formattedAmount: "10",
      formattedDate: "1 Jan",
      isDownloading: false,
    };
    render(
      <TableRowActions>
        <CommissionInvoiceActions invoice={invoice} onDownload={onDownload} />
      </TableRowActions>,
    );

    const menu = await openMenu(user);
    await user.click(within(menu).getByRole("button", { name: /download/i }));

    expect(onDownload).toHaveBeenCalledWith("i1");
  });

  it("floats the Ledger card menu over the amounts and keeps View details working", async () => {
    const user = userEvent.setup();
    const status = "PENDING";
    render(
      <InlineTableCardActions>
        <CommissionLedgerTable
          commissions={{
            items: [
              {
                id: "commission-1",
                createdAt: "2026-11-28T00:00:00.000Z",
                status,
                saleAmount: 123456789.12,
                commissionRate: 10,
                commissionAmount: 12345678.91,
              },
            ],
          }}
        />
      </InlineTableCardActions>,
    );

    const cards = screen.getByRole("list");
    const trigger = within(cards).getByRole("button", { name: "More actions" });
    await user.click(trigger);
    const menu = screen.getByRole("dialog", { name: "More actions" });
    expect(within(cards).getByText("₹12,34,56,789.12")).toBeVisible();
    // Outside the card, so opening it cannot push the amounts down.
    expect(cards).not.toContainElement(menu);

    await user.keyboard("{Escape}");
    expect(menu).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();

    await user.click(trigger);
    await user.click(
      within(screen.getByRole("dialog", { name: "More actions" })).getByRole(
        "button",
        { name: "View details" },
      ),
    );
    expect(
      screen.queryByRole("dialog", { name: "More actions" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeVisible();
  });

  it("opens the dispute dialog from a return's menu", async () => {
    const user = userEvent.setup();
    const row = {
      id: "r1",
      productLabel: "Phone",
      canRestock: true,
      canDispute: true,
      restocked: false,
      isDisputed: false,
    } as VendorReturnRowViewModel;
    render(
      <QueryClientProvider client={new QueryClient()}>
        <VendorReturnRestockAction row={row} />
      </QueryClientProvider>,
    );

    const menu = await openMenu(user);
    await user.click(within(menu).getByRole("button", { name: "Dispute" }));

    expect(
      screen.queryByRole("dialog", { name: "More actions" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("moves focus into the status editor and back to the menu", async () => {
    const user = userEvent.setup();
    function Harness() {
      const [updatingId, setUpdatingId] = useState<string | null>(null);
      return (
        <InlineTableCardActions>
          <VendorOrdersTable
            orders={[
              {
                id: "s1",
                orderId: "order-1",
                status: "PENDING",
                subtotal: 650,
                vendor: {
                  id: "v1",
                  businessName: "Vendor",
                  slug: "vendor",
                  logoUrl: null,
                },
              },
            ]}
            updatingId={updatingId}
            statusError={null}
            statusErrorId={null}
            onSetUpdatingId={setUpdatingId}
            onStatusChange={vi.fn()}
          />
        </InlineTableCardActions>
      );
    }
    render(<Harness />);

    const cards = screen.getByRole("list");
    const trigger = within(cards).getByRole("button", { name: "More actions" });
    const headerActions = trigger.closest("[data-card-header-actions]");
    expect(headerActions).toBeInTheDocument();

    await user.click(trigger);
    const menu = screen.getByRole("dialog", {
      name: "More actions",
    });
    await user.click(within(menu).getByRole("button", { name: "Update" }));

    await waitFor(() => expect(document.activeElement).not.toBe(document.body));
    expect(
      within(headerActions as HTMLElement).getByRole("combobox"),
    ).toHaveFocus();
    await user.click(
      within(headerActions as HTMLElement).getByRole("button", {
        name: "Close",
      }),
    );

    await waitFor(() =>
      expect(
        within(cards).getByRole("button", { name: "More actions" }),
      ).toHaveFocus(),
    );
  });
});
