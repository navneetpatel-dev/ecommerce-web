import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/shared/components/ui/table";
import { DataTable } from "../DataTable.component";
import type { DataTableColumn } from "@/shared/types/data-table/types";

type Row = { id: string; name: string; amount: string };

const columns: DataTableColumn<Row>[] = [
  { id: "name", header: "Coupon", accessor: "name" },
  { id: "amount", header: "Discount", accessor: "amount" },
];

const rows: Row[] = [{ id: "1", name: "SAVE10", amount: "10%" }];

/**
 * Dense dashboard tables are where assistive tech needs the most structure:
 * without a name the table is announced as an anonymous grid, and without
 * `scope` the header cells are guessed from layout (WCAG 1.3.1).
 */
describe("DataTable semantics", () => {
  it("names the table after its section title", () => {
    render(<DataTable title="Coupons" columns={columns} rows={rows} />);

    expect(screen.getByRole("table", { name: "Coupons" })).toBeInTheDocument();
  });

  it("marks every header cell as a column header", () => {
    render(<DataTable title="Coupons" columns={columns} rows={rows} />);

    const headers = screen.getAllByRole("columnheader");
    expect(headers).toHaveLength(2);
    for (const header of headers) {
      expect(header).toHaveAttribute("scope", "col");
    }
  });

  it("scopes the actions column header too", () => {
    render(
      <DataTable
        title="Coupons"
        columns={columns}
        rows={rows}
        actions={() => <button type="button">Edit</button>}
      />,
    );

    const headers = screen.getAllByRole("columnheader");
    expect(headers).toHaveLength(3);
    expect(headers[2]).toHaveAttribute("scope", "col");
  });

  it("shows the same placeholder for a blank accessor and a missing custom value", () => {
    render(
      <DataTable
        title="Coupons"
        rows={[{ id: "1", name: "   ", amount: "" }]}
        columns={[
          columns[0]!,
          { id: "amount", header: "Discount", cell: () => null },
          { id: "total", header: "Total", cell: () => 0 },
        ]}
      />,
    );

    const table = within(screen.getByRole("table", { name: "Coupons" }));
    expect(table.getAllByRole("cell", { name: LABELS.emptyCell })).toHaveLength(
      2,
    );
    expect(table.getByRole("cell", { name: "0" })).toBeInTheDocument();
  });

  it("shows the same placeholder in shared table cells used directly", () => {
    render(
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>{"   "}</TableCell>
            <TableCell>{0}</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );

    expect(
      screen.getByRole("cell", { name: LABELS.emptyCell }),
    ).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "0" })).toBeInTheDocument();
  });

  it("omits the name when the title is not plain text", () => {
    render(
      <DataTable title={<span>Coupons</span>} columns={columns} rows={rows} />,
    );

    expect(screen.getByRole("table")).not.toHaveAttribute("aria-label");
  });
});

describe("shared horizontal table scrollbar", () => {
  it.each([
    [
      "data table",
      () => <DataTable title="Coupons" columns={columns} rows={rows} />,
    ],
    [
      "plain table",
      () => (
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Coupon</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ),
    ],
  ])("appears only on overflow for a %s", (_, makeTable) => {
    render(makeTable());
    const scrollport = screen.getByRole("region", {
      name: LABELS.scrollableTable,
    });
    const scrollbar = { name: LABELS.tableHorizontalScrollbar };
    Object.defineProperty(scrollport, "clientWidth", { value: 600 });
    Object.defineProperty(scrollport, "scrollWidth", {
      value: 900,
      configurable: true,
    });

    fireEvent.resize(window);
    expect(screen.getByRole("slider", scrollbar)).toHaveAttribute("max", "300");

    Object.defineProperty(scrollport, "scrollWidth", { value: 600 });
    fireEvent.resize(window);
    expect(screen.queryByRole("slider", scrollbar)).toBeNull();
  });
});
