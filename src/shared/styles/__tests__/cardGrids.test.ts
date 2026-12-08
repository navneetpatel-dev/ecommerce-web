import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/** Card grids keep every card the same height, even when one has less to show. */
const GRIDS = [
  "products/styles/listing/productGrid.styles.ts",
  "wishlist/styles/view/wishlistView.styles.ts",
  "home/styles/vendor-spotlight/vendorSpotlightSection.styles.ts",
  "home/styles/category-rail/categoryRail.styles.ts",
  "vendors/styles/index/vendorsIndexView.styles.ts",
  "supportTickets/styles/list/ticketCardList.styles.ts",
  "bugReports/styles/list/bugReportCardList.styles.ts",
  "account/styles/addresses/addressesSection.styles.ts",
  "account/styles/payment-methods/savedPaymentMethodsSection.styles.ts",
  "reviews/styles/awaiting/awaitingReviews.styles.ts",
];

describe("card grids", () => {
  it.each(GRIDS)("have equal rows: %s", (file) => {
    const source = readFileSync(
      path.resolve(__dirname, "../../../features", file),
      "utf8",
    );
    expect(source).toContain("auto-rows-fr");
  });
});
