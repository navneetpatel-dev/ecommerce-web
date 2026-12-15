import { PDF_TABLE_LINE_HEIGHT, wrapPdfCell } from "./tablePdfText";
import type { positionTablePdfColumns } from "./positionTablePdfColumns";

const ROW_PADDING = 8;

export type PdfTableRow = {
  cells: string[][];
  height: number;
};

export function layoutPdfRow(
  values: string[],
  columns: ReturnType<typeof positionTablePdfColumns>,
  bold = false,
): PdfTableRow {
  const cells = columns.map(({ contentWidth }, index) =>
    wrapPdfCell(values[index] ?? "", contentWidth, bold),
  );
  const lines = Math.max(1, ...cells.map((cell) => cell.length));
  return { cells, height: lines * PDF_TABLE_LINE_HEIGHT + ROW_PADDING };
}

/** Keep ordinary rows together and continue oversized rows on later pages. */
export function paginatePdfRows(
  rows: PdfTableRow[],
  bodyHeight: number,
): PdfTableRow[][] {
  const pages: PdfTableRow[][] = [[]];
  let remaining = bodyHeight;

  const startPage = () => {
    pages.push([]);
    remaining = bodyHeight;
  };

  for (const row of rows) {
    if (row.height > remaining && remaining !== bodyHeight) startPage();
    if (row.height <= remaining) {
      pages.at(-1)!.push(row);
      remaining -= row.height;
      continue;
    }

    const lineLimit = Math.max(
      1,
      Math.floor((bodyHeight - ROW_PADDING) / PDF_TABLE_LINE_HEIGHT),
    );
    const lineCount = Math.max(...row.cells.map((cell) => cell.length));
    for (let start = 0; start < lineCount; start += lineLimit) {
      if (start > 0) startPage();
      const cells = row.cells.map((cell) =>
        cell.slice(start, start + lineLimit),
      );
      const height =
        Math.min(lineLimit, lineCount - start) * PDF_TABLE_LINE_HEIGHT +
        ROW_PADDING;
      pages.at(-1)!.push({ cells, height });
      remaining -= height;
    }
  }

  return pages;
}
