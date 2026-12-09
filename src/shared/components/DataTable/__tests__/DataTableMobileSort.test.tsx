import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { DataTable } from "../DataTable.component";
import type { DataTableColumn } from "../../../types/data-table/types";

const rows = [
  { id: "higher", total: 10.9 },
  { id: "lower", total: 10.12 },
];

const columns: DataTableColumn<(typeof rows)[number]>[] = [
  { id: "reference", header: "Reference", accessor: "id" },
  {
    id: "total",
    header: "Total",
    cell: (row) => <span>{row.total.toFixed(2)}</span>,
    mobileSortValue: (row) => row.total,
  },
];

describe("mobile table sorting", () => {
  beforeAll(() => {
    HTMLElement.prototype.hasPointerCapture = vi.fn().mockReturnValue(false);
    HTMLElement.prototype.scrollIntoView = vi.fn();
  });

  it("sorts the cards by the numeric value in both directions and can restore the original order", async () => {
    const user = userEvent.setup();
    render(
      <DataTable title="Orders" columns={columns} rows={rows} enableSorting />,
    );
    const sort = screen.getByRole("combobox", { name: "Sort by" });

    async function choose(name: string) {
      await user.click(sort);
      await user.click(await screen.findByRole("option", { name }));
    }

    function expectFirstCard(reference: string) {
      expect(
        within(screen.getAllByRole("listitem")[0]).getByText(reference),
      ).toBeInTheDocument();
    }

    expectFirstCard("higher");
    await choose("Total · Ascending");
    expectFirstCard("lower");
    await choose("Total · Descending");
    expectFirstCard("higher");
    await choose("Total · Ascending");
    expectFirstCard("lower");
    await choose("Default order");
    expectFirstCard("higher");
  });
});
