import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TableExportDropdown } from "../TableExportDropdown.component";
import type { DataTableColumn } from "@/shared/types/data-table/types";

type Product = { id: string; name: string; price: string };

const columns: DataTableColumn<Product>[] = [
  { id: "name", header: "Product", accessor: "name" },
  { id: "price", header: "Price", accessor: "price" },
];

const rows: Product[] = [
  { id: "1", name: "Laptop", price: "$999" },
  { id: "2", name: "Mouse", price: "$29" },
];

describe("TableExportDropdown", () => {
  it("renders export button and shows format options when clicked", async () => {
    const user = userEvent.setup();

    render(<TableExportDropdown columns={columns} rows={rows} />);

    const exportBtn = screen.getByRole("button", { name: "Export table data" });
    expect(exportBtn).toBeInTheDocument();

    await user.click(exportBtn);

    expect(screen.getByText("Excel")).toBeInTheDocument();
    expect(screen.getByText("PDF")).toBeInTheDocument();
    expect(screen.queryByText(/CSV/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/JSON/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/TSV/i)).not.toBeInTheDocument();
  });

  it("distinguishes current-page export from a supplied all-matching action", async () => {
    const user = userEvent.setup();
    const exportMatching = vi.fn();
    render(
      <TableExportDropdown
        columns={columns}
        rows={rows}
        totalRows={48}
        exportActions={[
          {
            id: "matching",
            label: "Export all matching (CSV)",
            onClick: exportMatching,
          },
        ]}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Export table data" }));
    expect(screen.getByText("Export current page (2)")).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: "Export all matching (CSV)" }),
    );
    expect(exportMatching).toHaveBeenCalledOnce();
  });

  it("calls custom onExport with selected rows when selection is active", async () => {
    const user = userEvent.setup();
    const handleExport = vi.fn();

    render(
      <TableExportDropdown
        columns={columns}
        rows={rows}
        selectedIds={["1"]}
        onExport={handleExport}
      />,
    );

    const exportBtn = screen.getByRole("button", { name: "Export table data" });
    await user.click(exportBtn);

    const excelOption = screen.getByText("Excel");
    await user.click(excelOption);

    expect(handleExport).toHaveBeenCalledWith("excel", [rows[0]]);
  });
});
