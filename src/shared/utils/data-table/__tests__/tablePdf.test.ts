import { describe, expect, it } from "vitest";
import { orderDateColumn } from "../../orders/orderTableLabels";
import { buildTablePdfBlob } from "../tablePdf";
import { wrapPdfCell } from "../tablePdfText";

describe("Orders table PDF", () => {
  it.each([7, 10])(
    "preserves the full Order Date with %i columns",
    async (count) => {
      const date = "14 Dec 2026, 07:10 pm";
      const headers = Array.from({ length: count - 1 }, () => "Order");
      const row = Array.from({ length: count - 1 }, () => "#F1B72C6F");

      const pdf = buildTablePdfBlob(
        "orders",
        [...headers, orderDateColumn.header],
        [[...row, date]],
        [...headers.map(() => undefined), orderDateColumn.pdfWidth],
      );

      expect(await pdf.text()).toContain(`(${date}) Tj`);
    },
  );
});

it("retains currency, punctuation, accents, and line breaks in exported cells", async () => {
  const value = "Café’s fee ₹1,234.50\n5–7 Dec";
  const pdf = await buildTablePdfBlob("payouts", ["Details"], [[value]]).text();
  expect(pdf).toContain("/WinAnsiEncoding");
  expect(pdf).toContain(String.raw`(Caf\351\222s fee Rs 1,234.50) Tj`);
  expect(pdf).toContain("(5-7 Dec) Tj");
});

it("preserves the meaning of unlimited coupon usage", async () => {
  const pdf = await buildTablePdfBlob("coupons", ["Usage"], [["3/∞"]]).text();
  expect(pdf).toContain("(3/Unlimited) Tj");
});

it("wraps narrow order cells without dropping text and repeats the headers", async () => {
  const headers = [
    "Tax invoice no",
    "Payment Status",
    "Payment method",
    "Order Date",
  ];
  const row = [
    "V001/2627/00000163",
    "PAID",
    "Cash on Delivery",
    "14 Dec 2026, 07:10 pm",
  ];
  const pdf = await buildTablePdfBlob(
    "orders",
    headers,
    Array.from({ length: 32 }, () => row),
    [60, 60, 60, 540],
  ).text();

  const fullCellText = (text: string, bold = false) =>
    wrapPdfCell(text, 52, bold).map((line) => `(${line}) Tj`);

  expect(pdf).toContain("(Page 2 of");
  for (const header of headers.slice(0, 3)) {
    for (const line of fullCellText(header, true)) {
      expect(pdf.split(line).length - 1).toBeGreaterThan(1);
    }
  }
  for (const value of row.slice(0, 3)) {
    for (const line of fullCellText(value)) expect(pdf).toContain(line);
  }
  expect(wrapPdfCell(row[0]!, 52, false).join("")).toBe(row[0]);
  expect(wrapPdfCell(row[2]!, 52, false).join(" ")).toBe(row[2]);
  expect(pdf).toContain("(14 Dec 2026, 07:10 pm) Tj");
  expect(pdf).not.toContain("...");
});
