import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LABELS } from "@/shared/constants/labels";
import { VendorBulkImportDialog } from "../../components/products/VendorBulkImportDialog.component";
import { BULK_IMPORT_COLUMNS } from "../../constants/products/bulkImport";
import { bulkImportSample } from "../../utils/products/bulkImportSample";

/** A CSV line's cells, quotes and quoted commas included. */
const cells = (line: string) =>
  [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)]
    .slice(0, -1)
    .map((match) => match[1]!);

describe("bulk import help", () => {
  afterEach(() => vi.restoreAllMocks());

  it("names every column and offers a sample file", async () => {
    const created = vi.fn(() => "blob:sample");
    URL.createObjectURL = created;
    URL.revokeObjectURL = vi.fn();
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => undefined);
    render(<VendorBulkImportDialog />);
    const user = userEvent.setup();
    await user.click(
      screen.getByRole("button", { name: LABELS.bulkImportProducts }),
    );
    const dialog = screen.getByRole("dialog");
    for (const column of BULK_IMPORT_COLUMNS) {
      expect(dialog.textContent).toContain(column);
    }
    expect(dialog).toHaveTextContent("separate them with |");
    await user.click(
      screen.getByRole("button", { name: LABELS.bulkImportDownloadSample }),
    );
    expect(created).toHaveBeenCalled();
    expect(click).toHaveBeenCalled();
  });

  it("gives a sample whose row fills known columns only", () => {
    const [header, row] = bulkImportSample().trim().split("\n");
    const names = cells(header!);
    expect(names.length).toBeGreaterThan(8);
    for (const name of names) expect(BULK_IMPORT_COLUMNS).toContain(name);
    expect(cells(row!)).toHaveLength(names.length);
  });
});
