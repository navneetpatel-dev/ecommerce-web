import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/** Where a shop's or product's name is drawn in a narrow column, and the key that styles it. */
const NAMES: [string, RegExp][] = [
  [
    "features/admin-dashboard/styles/analytics/analyticsRankedList.styles.ts",
    /itemLabel:\s*"([^"]*)"/,
  ],
  [
    "features/admin-dashboard/styles/orders/adminOrderShipmentAction.styles.ts",
    /vendorName:\s*"([^"]*)"/,
  ],
  [
    "features/supportTickets/styles/detail/ticketShipmentSummary.styles.ts",
    /vendorName:\s*"([^"]*)"/,
  ],
  [
    "features/admin-dashboard/styles/orders/adminOrderFulfillment.styles.ts",
    /productName:\s*"([^"]*)"/,
  ],
];

describe("long shop and product names", () => {
  it.each(NAMES)(
    "wrap on phones and retain the desktop clamp: %s",
    (file, pattern) => {
      const source = readFileSync(
        path.resolve(__dirname, "../..", "..", file),
        "utf8",
      );
      const classes = pattern.exec(source)?.[1]?.split(" ") ?? [];
      expect(classes).toContain("sm:line-clamp-2");
      expect(classes).toContain("max-sm:[overflow-wrap:anywhere]");
      expect(classes).toContain("break-words");
      expect(classes).not.toContain("truncate");
    },
  );
});

describe("shop pills", () => {
  it("stay on one line, so cards and rows line up", () => {
    const source = readFileSync(
      path.resolve(
        __dirname,
        "../..",
        "..",
        "shared/styles/orders/vendorOrderComponents.styles.ts",
      ),
      "utf8",
    );
    expect(source).toMatch(
      /vendorStripStyles = \{[^}]*?\n {2}name:\s*"[^"]*\btruncate\b/,
    );
  });
});
