import { strToU8, zipSync } from "fflate";

const xlsxMime =
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
const officeRelationships =
  "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
const packageRelationships =
  "http://schemas.openxmlformats.org/package/2006/relationships";
const spreadsheetNamespace =
  "http://schemas.openxmlformats.org/spreadsheetml/2006/main";

function escapeXml(value: string): string {
  return (
    value
      // Preserve literal Excel escape sequences and replace XML-invalid controls.
      .replace(/_x[0-9a-f]{4}_/gi, (match) => `_x005F_${match.slice(1)}`)
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]/g, " ")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
  );
}

function columnName(index: number): string {
  let name = "";
  for (
    let position = index + 1;
    position > 0;
    position = Math.floor((position - 1) / 26)
  ) {
    name = String.fromCharCode(65 + ((position - 1) % 26)) + name;
  }
  return name;
}

function worksheetXml(headers: string[], rows: string[][]): string {
  // Widths are in units of the default font's digit width. Extra space accommodates wide
  // glyphs and bold headers. Very long values wrap rather than making the sheet unusably wide.
  const columns = headers.map((header, index) => {
    const longestLine = [header, ...rows.map((row) => row[index] ?? "")]
      .flatMap((value) => value.split(/\r?\n/))
      .reduce((longest, line) => Math.max(longest, line.length), 0);
    const width = Math.min(72, Math.max(10, Math.ceil(longestLine * 1.65 + 4)));
    const number = index + 1;
    return `<col min="${number}" max="${number}" width="${width}" customWidth="1"/>`;
  });

  const sheetRows = [headers, ...rows].map((row, index) => {
    const rowNumber = index + 1;
    const cells = headers
      .map((_header, column) => {
        const reference = `${columnName(column)}${rowNumber}`;
        const style = rowNumber === 1 ? 1 : 0;
        const text = escapeXml(row[column] ?? "");
        return `<c r="${reference}" s="${style}" t="inlineStr"><is><t xml:space="preserve">${text}</t></is></c>`;
      })
      .join("");
    return `<row r="${rowNumber}">${cells}</row>`;
  });

  return `<worksheet xmlns="${spreadsheetNamespace}"><cols>${columns.join("")}</cols><sheetData>${sheetRows.join("")}</sheetData></worksheet>`;
}

const contentTypes = `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

const styles = `<styleSheet xmlns="${spreadsheetNamespace}">
  <fonts count="2">
    <font><sz val="10"/><name val="Arial"/></font>
    <font><b/><sz val="10"/><name val="Arial"/></font>
  </fonts>
  <fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>
  <borders count="1"><border/></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="2">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
  </cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;

export function buildExcelWorkbook(headers: string[], rows: string[][]): Blob {
  const parts = {
    "[Content_Types].xml": contentTypes,
    "_rels/.rels": `<Relationships xmlns="${packageRelationships}">
      <Relationship Id="rId1" Type="${officeRelationships}/officeDocument" Target="xl/workbook.xml"/>
    </Relationships>`,
    "xl/workbook.xml": `<workbook xmlns="${spreadsheetNamespace}" xmlns:r="${officeRelationships}">
      <sheets><sheet name="Export" sheetId="1" r:id="rId1"/></sheets>
    </workbook>`,
    "xl/_rels/workbook.xml.rels": `<Relationships xmlns="${packageRelationships}">
      <Relationship Id="rId1" Type="${officeRelationships}/worksheet" Target="worksheets/sheet1.xml"/>
      <Relationship Id="rId2" Type="${officeRelationships}/styles" Target="styles.xml"/>
    </Relationships>`,
    "xl/worksheets/sheet1.xml": worksheetXml(headers, rows),
    "xl/styles.xml": styles,
  };
  const encoded = Object.fromEntries(
    Object.entries(parts).map(([name, xml]) => [
      name,
      strToU8(`<?xml version="1.0" encoding="UTF-8"?>${xml}`),
    ]),
  );

  return new Blob([new Uint8Array(zipSync(encoded))], { type: xlsxMime });
}
