import { strFromU8, unzipSync } from "fflate";
import { describe, expect, it } from "vitest";
import { buildExcelWorkbook } from "../tableExcel";

describe("Excel Orders export", () => {
  it("generates a native workbook with wide wrapped cells and preserves order values as text", async () => {
    const headers = [
      "Tax Invoice",
      "Payment Status",
      "Payment Method",
      "Order Date",
    ];
    const values = [
      "V001/2627/00000163",
      "PAID",
      "Cash on Delivery",
      "14 Dec 2026, 07:10 pm",
    ];
    const workbook = buildExcelWorkbook(headers, [values, ['=1<2 & "text"']]);
    const bytes = new Uint8Array(await workbook.arrayBuffer());
    const parts = unzipSync(bytes);
    const parser = new DOMParser();
    const parse = (name: string) =>
      parser.parseFromString(strFromU8(parts[name]!), "application/xml");
    const sheet = parse("xl/worksheets/sheet1.xml");
    const text = Array.from(
      sheet.querySelectorAll("c"),
      (cell) => cell.textContent,
    );
    const widths = Array.from(sheet.querySelectorAll("col"), (column) =>
      Number(column.getAttribute("width")),
    );

    expect(workbook.type).toBe(
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    expect(Array.from(bytes.slice(0, 4))).toEqual([80, 75, 3, 4]);
    expect(Object.keys(parts)).toEqual(
      expect.arrayContaining([
        "[Content_Types].xml",
        "_rels/.rels",
        "xl/workbook.xml",
        "xl/_rels/workbook.xml.rels",
      ]),
    );
    expect(text.slice(0, 8)).toEqual([...headers, ...values]);
    expect(text[8]).toBe('=1<2 & "text"');
    expect(sheet.querySelectorAll("c[t=inlineStr]")).toHaveLength(text.length);
    expect(sheet.querySelector("f")).toBeNull();
    expect(widths).toHaveLength(headers.length);
    for (const [index, width] of widths.entries()) {
      expect(width).toBeGreaterThan(
        Math.max(headers[index]!.length, values[index]!.length),
      );
    }
    expect(
      parse("xl/styles.xml").querySelectorAll("alignment[wrapText='1']"),
    ).toHaveLength(2);
  });
});
