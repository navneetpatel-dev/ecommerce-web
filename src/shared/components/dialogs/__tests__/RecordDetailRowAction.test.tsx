import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  RecordDetailMenu,
  RecordDetailRowAction,
} from "../RecordDetailRowAction.component";
import { TableRowActions } from "@/shared/components/DataTable/TableRowActions.component";

describe("complete details from custom module rows", () => {
  it("opens payout fields omitted from the summary and retains the dialog after the menu closes", async () => {
    const user = userEvent.setup();
    render(
      <QueryClientProvider client={new QueryClient()}>
        <RecordDetailMenu
          record={{
            id: "private-payout-id",
            amount: 120,
            remarks: "Bank settlement completed",
            paymentReferenceNumber: "BANK-123",
            proofOfPaymentUrl: "/proof.jpg",
          }}
        />
      </QueryClientProvider>,
    );
    await user.click(screen.getByRole("button", { name: /more actions/i }));
    await user.click(
      await screen.findByRole("button", { name: "View details" }),
    );
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Bank settlement completed")).toBeInTheDocument();
    expect(screen.getByText("BANK-123")).toBeInTheDocument();
    expect(screen.queryByText("private-payout-id")).not.toBeInTheDocument();
  });
  it("fetches complete data for a summarized catalogue row", async () => {
    const user = userEvent.setup();
    const fetchRecord = vi.fn().mockResolvedValue({
      id: "product",
      name: "Cup",
      notes: "Full record loaded",
    });
    render(
      <TableRowActions>
        <RecordDetailRowAction
          record={{ id: "product", name: "Cup" }}
          fetchRecord={fetchRecord}
        />
      </TableRowActions>,
    );
    await user.click(screen.getByRole("button", { name: /more actions/i }));
    await user.click(
      await screen.findByRole("button", { name: "View details" }),
    );
    expect(await screen.findByText("Full record loaded")).toBeInTheDocument();
    expect(fetchRecord).toHaveBeenCalledTimes(1);
  });
});
