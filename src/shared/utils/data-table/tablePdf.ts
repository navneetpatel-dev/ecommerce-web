import { positionTablePdfColumns } from "./positionTablePdfColumns";
import {
  layoutPdfRow,
  paginatePdfRows,
  type PdfTableRow,
} from "./tablePdfRows";
import {
  escapePdfText,
  measurePdfText,
  PDF_TABLE_FONT_SIZE,
  PDF_TABLE_LINE_HEIGHT,
} from "./tablePdfText";

const PAGE_HEIGHT = 612;
const MARGIN = 36;
const HEADER_Y = PAGE_HEIGHT - 44;
const TABLE_TOP_Y = PAGE_HEIGHT - 74;
const BOTTOM_MARGIN = 40;

function measuredPdfWidths(
  headers: string[],
  rows: string[][],
  tableWidth: number,
) {
  const sizes = headers.map((header, index) => {
    let ideal = measurePdfText(header, true);
    let minimum = Math.min(
      88,
      Math.max(
        24,
        ...header.split(/\s+/).map((word) => measurePdfText(word, true)),
      ),
    );
    for (const row of rows) {
      for (const line of (row[index] ?? "").split(/\r?\n/)) {
        ideal = Math.max(ideal, measurePdfText(line));
        for (const word of line.split(/\s+/)) {
          minimum = Math.max(minimum, Math.min(88, measurePdfText(word)));
        }
      }
    }
    return {
      ideal: Math.min(195, Math.max(ideal, minimum) + 8),
      minimum: minimum + 8,
    };
  });
  const minimumWidth = sizes.reduce((width, size) => width + size.minimum, 0);
  const flexibleWidth = sizes.reduce(
    (width, size) => width + size.ideal - size.minimum,
    0,
  );
  const available = tableWidth - minimumWidth;
  if (available <= 0) return sizes.map(({ minimum }) => minimum);
  if (flexibleWidth <= available) {
    return sizes.map(
      ({ ideal }) => ideal + (available - flexibleWidth) / sizes.length,
    );
  }
  return sizes.map(
    ({ ideal, minimum }) =>
      minimum + ((ideal - minimum) * available) / flexibleWidth,
  );
}

function buildPageStream(
  title: string,
  header: PdfTableRow,
  rows: PdfTableRow[],
  pageNum: number,
  totalPages: number,
  columns: ReturnType<typeof positionTablePdfColumns>,
  pageWidth: number,
): string {
  const lines: string[] = [];
  lines.push("BT");
  lines.push("/F2 12 Tf");
  lines.push(`${MARGIN} ${HEADER_Y} Td`);
  lines.push(`(${escapePdfText(title)}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F1 8 Tf");
  lines.push(`${pageWidth - MARGIN - 70} ${HEADER_Y} Td`);
  lines.push(`(Page ${pageNum} of ${totalPages}) Tj`);
  lines.push("ET");

  lines.push("0.92 0.93 0.95 rg");
  lines.push(
    `${MARGIN} ${TABLE_TOP_Y - header.height} ${pageWidth - MARGIN * 2} ${header.height} re f`,
  );
  lines.push("0 0 0 rg");

  let top = TABLE_TOP_Y;
  [header, ...rows].forEach((row, rowIndex) => {
    const font = rowIndex === 0 ? "/F2" : "/F1";
    row.cells.forEach((cell, columnIndex) => {
      const { x } = columns[columnIndex]!;
      cell.forEach((value, lineIndex) => {
        const y = top - 11 - lineIndex * PDF_TABLE_LINE_HEIGHT;
        lines.push(
          "BT",
          `${font} ${PDF_TABLE_FONT_SIZE} Tf`,
          `${x.toFixed(1)} ${y.toFixed(1)} Td`,
          `(${escapePdfText(value)}) Tj`,
          "ET",
        );
      });
    });
    top -= row.height;
  });

  return lines.join("\n");
}

/** Builds a multi-page landscape PDF 1.4 document for table rows without external deps. */
export function buildTablePdfBlob(
  title: string,
  headers: string[],
  rows: string[][],
  preferredWidths: (number | undefined)[] = [],
): Blob {
  // Dense tables need enough printable width for dates and references.
  const pageWidth = headers.length >= 12 ? 1008 : 792;
  const tableWidth = pageWidth - MARGIN * 2;
  const widths = preferredWidths.some((width) => width !== undefined)
    ? preferredWidths
    : measuredPdfWidths(headers, rows, tableWidth);
  const columns = positionTablePdfColumns(
    headers.length,
    widths,
    tableWidth,
    MARGIN,
  );
  const header = layoutPdfRow(headers, columns, true);
  const body = rows.map((row) => layoutPdfRow(row, columns));
  const chunks = paginatePdfRows(
    body,
    TABLE_TOP_Y - BOTTOM_MARGIN - header.height,
  );

  const objects: string[] = [];
  const pageObjIds: number[] = [];
  const totalPages = chunks.length;

  // 1: Catalog, 2: Pages, 3: F1 Helvetica, 4: F2 Helvetica-Bold
  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push(""); // placeholder for Pages
  objects.push(
    "3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n",
  );
  objects.push(
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n",
  );

  chunks.forEach((chunk, idx) => {
    const contentId = objects.length + 1;
    const pageId = objects.length + 2;
    const stream = buildPageStream(
      title,
      header,
      chunk,
      idx + 1,
      totalPages,
      columns,
      pageWidth,
    );
    objects.push(
      `${contentId} 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
    );
    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${PAGE_HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`,
    );
    pageObjIds.push(pageId);
  });

  objects[1] = `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageObjIds.length} >>\nendobj\n`;

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return new Blob([pdf], { type: "application/pdf" });
}
