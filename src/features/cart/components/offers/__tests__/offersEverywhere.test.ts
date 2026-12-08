import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Every summary a shopper buys from shows the same offers and cashback, below its total.
 * Each entry lists the total first, then what must follow it.
 */
const SUMMARIES: Record<string, string[]> = {
  "cart/components/page/CartPageView/OrderSummaryAside.component.tsx": [
    "<OrderSummaryPanel",
    "<CartCouponSection",
    "cashbackCategoryIds={cashbackCategoryIds}",
  ],
  "cart/components/drawer/CartDrawerSummary.component.tsx": [
    "styles.totalRow",
    "<CartDrawerOffers",
  ],
  "checkout/components/page-view/CheckoutPageView/OrderSummaryPanel.component.tsx":
    ["<OrderSummaryFinalTotal", "{offers}"],
};

describe("offers on order summaries", () => {
  it.each(Object.entries(SUMMARIES))("%s", (file, blocks) => {
    const source = readFileSync(
      join(process.cwd(), "src/features", file),
      "utf8",
    );
    const positions = blocks.map((block) => source.lastIndexOf(block));
    expect(positions).not.toContain(-1);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });
});
