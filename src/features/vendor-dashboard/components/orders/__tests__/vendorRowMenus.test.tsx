import { useState } from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import { CommissionMobileCard } from "../../commission/CommissionLedgerTable/CommissionMobileCard.component";
import { CommissionInvoiceTableRow } from "../../commission/CommissionInvoicesTable/CommissionInvoiceTableRow.component";
import { VendorReturnRestockAction } from "../../returns/VendorReturnsTable/VendorReturnRestockAction.component";
import { VendorSubOrderCards } from "../VendorOrdersTable/VendorSubOrderCards.component";
import { useVendorOrdersTable } from "../../../hooks/orders/useVendorOrdersTable.hook";
import type { VendorReturnRowViewModel } from "../../../hooks/returns/useVendorReturnsTablePresentation.hook";

type User = ReturnType<typeof userEvent.setup>;

async function openMenu(user: User) {
  await user.click(screen.getByRole("button", { name: "More actions" }));
  return screen.getByRole("dialog", { name: "More actions" });
}

const inTable = (row: React.ReactNode) =>
  render(
    <table>
      <tbody>{row}</tbody>
    </table>,
  );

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
    inTable(
      <CommissionInvoiceTableRow
        invoice={invoice as never}
        onDownload={onDownload}
      />,
    );

    const menu = await openMenu(user);
    await user.click(within(menu).getByRole("button", { name: /download/i }));

    expect(onDownload).toHaveBeenCalledWith("i1");
  });

  it("opens the Ledger card menu above the amounts and keeps View details working", async () => {
    const user = userEvent.setup();
    const status = "PENDING";
    render(
      <ul>
        <CommissionMobileCard
          row={{
            id: "commission-1",
            record: { id: "commission-1", status },
            status,
            dateLabel: "28 Nov 2026",
            saleAmountLabel: "₹12,34,56,789.12",
            rateLabel: "10%",
            commissionAmountLabel: "₹1,23,45,678.91",
            gstAmountLabel: "₹22,22,222.20",
            tdsAmountLabel: "₹1,23,456.79",
            tdsRateLabel: "—",
          }}
        />
      </ul>,
    );

    const trigger = screen.getByRole("button", { name: "More actions" });
    await user.click(trigger);
    const menu = screen.getByRole("group", { name: "More actions" });
    const amount = screen.getByText("₹12,34,56,789.12");
    expect(menu.closest("[data-card-header-actions]")).toContainElement(
      trigger,
    );
    expect(
      menu.compareDocumentPosition(amount) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    await user.tab();
    await user.keyboard("{Escape}");
    expect(menu).not.toBeVisible();
    expect(trigger).toHaveFocus();

    await user.click(trigger);
    await user.click(
      within(menu).getByRole("button", { name: "View details" }),
    );
    expect(menu).not.toBeVisible();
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
      const table = useVendorOrdersTable({
        orders: [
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
        ],
        updatingId,
        statusError: null,
        statusErrorId: null,
        onSetUpdatingId: setUpdatingId,
        onStatusChange: vi.fn(),
      });
      return (
        <VendorSubOrderCards
          rows={table.rows}
          updatingId={updatingId}
          renderActions={table.renderActions}
        />
      );
    }
    render(<Harness />);

    const trigger = screen.getByRole("button", { name: "More actions" });
    const headerActions = trigger.closest("[data-card-header-actions]");
    expect(headerActions).toBeInTheDocument();

    await user.click(trigger);
    const menu = within(headerActions as HTMLElement).getByRole("group", {
      name: "More actions",
    });
    await user.click(within(menu).getByRole("button", { name: "Update" }));

    await waitFor(() => expect(document.activeElement).not.toBe(document.body));
    expect(headerActions).toHaveClass("col-span-full");
    await user.click(
      within(headerActions as HTMLElement).getByRole("button", {
        name: "Close",
      }),
    );

    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "More actions" }),
      ).toHaveFocus(),
    );
  });
});
