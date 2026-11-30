import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/** Where a shop's or product's name is drawn in a narrow column, and the key that styles it. */
const NAMES: [string, RegExp][] = [
  [
    "shared/styles/orders/vendorOrderComponents.styles.ts",
    /vendorStripStyles = \{[^}]*?\n  name:\s*"([^"]*)"/,
  ],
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
    "features/admin-dashboard/components/orders/AdminOrderDetailDrawer.component.tsx",
    /<p className="([^"]*)">\s*\{item\.productName\}/,
  ],
];

describe("long shop and product names", () => {
  it.each(NAMES)("take up to two lines: %s", (file, pattern) => {
    const source = readFileSync(
      path.resolve(__dirname, "../..", "..", file),
      "utf8",
    );
    const classes = pattern.exec(source)?.[1]?.split(" ") ?? [];
    expect(classes).toContain("line-clamp-2");
    expect(classes).toContain("break-words");
    expect(classes).not.toContain("truncate");
  });
});
