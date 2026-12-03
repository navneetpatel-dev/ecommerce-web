import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VendorBulkImportDialog } from "../../components/products/VendorBulkImportDialog.component";
import { BULK_IMPORT_COLUMNS } from "../../constants/products/bulkImport";
import { bulkImportSample } from "../../utils/products/bulkImportSample";

/** A CSV line's cells, quotes and quoted commas included. */
const cells = (line: string) =>
  [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)]
    .slice(0, -1)
    .map((match) => match[1]!);

describe("bulk import help", () => {
  it("opens the durable import workspace from the vendor catalog", () => {
    render(<VendorBulkImportDialog onImported={() => undefined} />);
    expect(
      screen.getByRole("link", { name: "Import products" }),
    ).toHaveAttribute("href", "/vendor/dashboard/products/import");
  });

  it("gives a sample whose row fills known columns only", () => {
    const [header, row] = bulkImportSample().trim().split("\n");
    const names = cells(header!);
    expect(names.length).toBeGreaterThan(8);
    for (const name of names) expect(BULK_IMPORT_COLUMNS).toContain(name);
    expect(cells(row!)).toHaveLength(names.length);
  });
});
