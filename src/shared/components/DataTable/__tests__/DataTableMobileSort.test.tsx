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

  it("keeps primary filters and sort outside the tablet table tools", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query === "(width < 64rem)",
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    try {
      const user = userEvent.setup();
      render(
        <DataTable
          title="Orders"
          columns={columns}
          rows={rows}
          mobileFilters={<button type="button">Filters</button>}
          enableSorting
          enableColumnVisibility
          onRefresh={vi.fn()}
          pagination={{
            page: 1,
            totalPages: 1,
            from: 1,
            to: 2,
            total: 2,
            onPageChange: vi.fn(),
          }}
        />,
      );

      expect(screen.getByRole("button", { name: "Filters" })).toBeVisible();
      expect(screen.getByRole("combobox", { name: "Sort by" })).toBeVisible();
      expect(screen.getByRole("status")).toHaveTextContent("Showing");
      await user.click(screen.getByRole("button", { name: "Table tools" }));
      const tools = within(screen.getByRole("dialog", { name: "Table tools" }));
      expect(tools.getByRole("button", { name: "Refresh" })).toBeVisible();
      expect(tools.queryByRole("button", { name: "Filters" })).toBeNull();
    } finally {
      vi.unstubAllGlobals();
    }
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
