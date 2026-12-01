const PAGE_WIDTH = 792; // Letter landscape
const PAGE_HEIGHT = 612;
const MARGIN = 36;
const HEADER_Y = PAGE_HEIGHT - 44;
const TABLE_TOP_Y = PAGE_HEIGHT - 74;
const ROW_HEIGHT = 18;
const BOTTOM_MARGIN = 40;

function sanitizePdfText(value: string): string {
  return value
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function fitCell(text: string, maxChars: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxChars) return clean;
  return `${clean.slice(0, Math.max(1, maxChars - 1))}...`;
}

function buildPageStream(
  title: string,
  headers: string[],
  rows: string[][],
  pageNum: number,
  totalPages: number,
): string {
  const usableWidth = PAGE_WIDTH - MARGIN * 2;
  const colCount = Math.max(1, headers.length);
  const colWidth = usableWidth / colCount;
  const maxChars = Math.max(8, Math.floor(colWidth / 5.2));

  const lines: string[] = [];
  lines.push("BT");
  lines.push("/F2 12 Tf");
  lines.push(`${MARGIN} ${HEADER_Y} Td`);
  lines.push(`(${sanitizePdfText(title)}) Tj`);
  lines.push("ET");

  lines.push("BT");
  lines.push("/F1 8 Tf");
  lines.push(`${PAGE_WIDTH - MARGIN - 70} ${HEADER_Y} Td`);
  lines.push(`(Page ${pageNum} of ${totalPages}) Tj`);
  lines.push("ET");

  // Header row background
  lines.push("0.92 0.93 0.95 rg");
  lines.push(
    `${MARGIN} ${TABLE_TOP_Y - ROW_HEIGHT + 4} ${usableWidth} ${ROW_HEIGHT} re f`,
  );
  lines.push("0 0 0 rg");

  headers.forEach((header, i) => {
    const x = MARGIN + i * colWidth + 4;
    const y = TABLE_TOP_Y - 10;
    lines.push("BT");
    lines.push("/F2 8 Tf");
    lines.push(`${x.toFixed(1)} ${y.toFixed(1)} Td`);
    lines.push(`(${sanitizePdfText(fitCell(header, maxChars))}) Tj`);
    lines.push("ET");
  });

  rows.forEach((row, rIdx) => {
    const y = TABLE_TOP_Y - (rIdx + 1) * ROW_HEIGHT - 10;
    row.forEach((cell, cIdx) => {
      const x = MARGIN + cIdx * colWidth + 4;
      lines.push("BT");
      lines.push("/F1 8 Tf");
      lines.push(`${x.toFixed(1)} ${y.toFixed(1)} Td`);
      lines.push(`(${sanitizePdfText(fitCell(cell ?? "", maxChars))}) Tj`);
      lines.push("ET");
    });
  });

  return lines.join("\n");
}

/** Builds a multi-page landscape PDF 1.4 document for table rows without external deps. */
export function buildTablePdfBlob(
  title: string,
  headers: string[],
  rows: string[][],
): Blob {
  const rowsPerPage = Math.max(
    1,
    Math.floor((TABLE_TOP_Y - BOTTOM_MARGIN) / ROW_HEIGHT) - 1,
  );
  const chunks: string[][][] = [];
  for (let i = 0; i < rows.length; i += rowsPerPage) {
    chunks.push(rows.slice(i, i + rowsPerPage));
  }
  if (chunks.length === 0) chunks.push([]);

  const objects: string[] = [];
  const pageObjIds: number[] = [];
  const totalPages = chunks.length;

  // 1: Catalog, 2: Pages, 3: F1 Helvetica, 4: F2 Helvetica-Bold
  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  objects.push(""); // placeholder for Pages
  objects.push(
    "3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
  );
  objects.push(
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  );

  chunks.forEach((chunk, idx) => {
    const contentId = objects.length + 1;
    const pageId = objects.length + 2;
    const stream = buildPageStream(title, headers, chunk, idx + 1, totalPages);
    objects.push(
      `${contentId} 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
    );
    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`,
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
