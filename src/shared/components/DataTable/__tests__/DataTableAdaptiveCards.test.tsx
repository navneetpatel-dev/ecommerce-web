import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { DataTableColumn } from "@/shared/types/data-table/types";
import { DataTable } from "../DataTable.component";

interface Row {
  title: string;
  payoutStatus: string;
  netAmount: string;
  salesAmount: string;
  reference: string;
  notes: string;
}

const columns: DataTableColumn<Row>[] = [
  { id: "title", header: "Record", accessor: "title" },
  { id: "payoutStatus", header: "Payout status", accessor: "payoutStatus" },
  { id: "netAmount", header: "Net payout", accessor: "netAmount" },
  {
    id: "salesAmount",
    header: "Net sales before tax withheld",
    accessor: "salesAmount",
  },
  { id: "reference", header: "Reference", accessor: "reference" },
  { id: "notes", header: "Notes", accessor: "notes" },
];

const row: Row = {
  title: "29 March – 27 April 2026",
  payoutStatus: "PAID",
  netAmount: "₹15,38,109.43",
  salesAmount: "₹15,71,933.22",
  reference: "ACCOUNTRECONCILIATIONREFERENCE".repeat(4),
  notes: "Sales and deductions for the payout period, including GST.",
};

describe("adaptive table cards", () => {
  it("groups metrics, promotes status, and keeps long text in full-width fields", () => {
    render(<DataTable columns={columns} rows={[row]} title="Payouts" />);

    const card = within(screen.getByRole("listitem"));
    const net = card.getByText(row.netAmount);
    const sales = card.getByText(row.salesAmount);
    expect(net.closest("dl")).toBe(sales.closest("dl"));
    expect(net).toHaveClass("tabular-nums");
    expect(card.getByText("PAID")).toHaveClass("text-success");
    expect(card.getByText(row.reference).parentElement).toHaveClass(
      "col-span-full",
    );
    expect(card.getByText(row.notes).parentElement).toHaveClass(
      "col-span-full",
    );

    const desktop = within(screen.getByRole("table", { name: "Payouts" }));
    expect(
      desktop.getAllByRole("columnheader").map((header) => header.textContent),
    ).toEqual(columns.map((column) => column.header));
    expect(desktop.getByText("PAID")).not.toHaveClass("text-success");
  });

  it("treats a numeric-looking reference as an identifier", () => {
    render(
      <DataTable
        title="Payouts"
        columns={columns}
        rows={[{ ...row, reference: "000100200300400" }]}
      />,
    );

    const card = within(screen.getByRole("listitem"));
    expect(card.getByText("000100200300400")).not.toHaveClass("tabular-nums");
  });
});
