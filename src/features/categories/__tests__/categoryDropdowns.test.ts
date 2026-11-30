import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("category dropdowns", () => {
  /** Mapping the fetched tree directly lists only its top level. */
  it("are never built from the top level alone", () => {
    const root = path.resolve(__dirname, "../..");
    const offenders = (readdirSync(root, { recursive: true }) as string[])
      .filter((file) => file.endsWith(".tsx") && !file.includes("__tests__"))
      .filter((file) => {
        const source = readFileSync(path.join(root, file), "utf8");
        return (
          source.includes("<SelectItem") &&
          source.includes("useCategories(") &&
          /\bcategories\??\.map\(/.test(source)
        );
      });
    expect(offenders).toEqual([]);
  });
});
