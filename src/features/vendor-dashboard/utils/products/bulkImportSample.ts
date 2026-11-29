import {
  BULK_IMPORT_COLUMNS,
  BULK_IMPORT_EXAMPLE,
} from "../../constants/products/bulkImport";

const quoted = (cell: string) =>
  /[",\n]/.test(cell) ? `"${cell.replace(/"/g, '""')}"` : cell;

/** A CSV of the header and one example row. */
export function bulkImportSample(): string {
  const columns = BULK_IMPORT_COLUMNS.filter(
    (column) => BULK_IMPORT_EXAMPLE[column] !== undefined,
  );
  const row = columns.map((column) => quoted(BULK_IMPORT_EXAMPLE[column]!));
  return `${columns.join(",")}\n${row.join(",")}\n`;
}
