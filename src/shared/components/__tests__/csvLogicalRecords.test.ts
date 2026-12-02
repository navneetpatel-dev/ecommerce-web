import { describe, expect, it } from "vitest";
import { countCsvRecords } from "../../utils/uploads/countCsvRecords";
import { validateFilePickerFile } from "../../utils/uploads/filePickerValidation";
describe("CSV logical record limits", () => {
  it("counts multiline quoted descriptions as one record and skips blank lines", async () => {
    const text = `name,description\n\nFirst,"${"line\n".repeat(501)}end"\nSecond,Description`;
    expect(countCsvRecords(text)).toBe(3);
    const file = {
      name: "products.csv",
      type: "text/csv",
      size: text.length,
      text: async () => text,
    } as File;
    expect(await validateFilePickerFile(file, { maxRows: 2 })).toBeNull();
    expect(await validateFilePickerFile(file, { maxRows: 1 })).toContain(
      "found 2 rows",
    );
  });
  it("handles escaped quotes and embedded commas", () => {
    expect(countCsvRecords('a,b\r\n"a,""b""","line\r\nline"\r\n')).toBe(2);
  });
});
