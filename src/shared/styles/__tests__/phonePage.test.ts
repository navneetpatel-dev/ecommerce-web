import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PHONE_PAGE } from "../layout/phonePage.styles";

/** Shopper pages that share the phone header and spacing rules. */
const PAGES = [
  "account/styles/layout/accountLayout.styles.ts",
  "cart/styles/page/cartPageView.styles.ts",
  "checkout/styles/page-view/checkoutPageView.styles.ts",
  "orders/styles/list/ordersList.styles.ts",
  "orders/styles/detail/orderDetailHeader.styles.ts",
  "orders/styles/confirmation/orderConfirmation.styles.ts",
  "wallet/pages/wallet/walletPage.styles.ts",
  "cashback/styles/cashbackHistoryPage.styles.ts",
  "giftCards/pages/mine/myGiftCardsPage.styles.ts",
  "giftCards/pages/purchase/giftCardPurchasePage.styles.ts",
  "help/styles/home/helpHomeView.styles.ts",
  "help/styles/article/helpArticleView.styles.ts",
  "content/styles/contact/contactView.styles.ts",
];

describe("phone page rules", () => {
  it("never reach a screen wider than a phone", () => {
    for (const classes of Object.values(PHONE_PAGE)) {
      expect(classes).toMatch(/^max-sm:\S+$/);
    }
  });

  it.each(PAGES)("are used by %s", (file) => {
    const source = readFileSync(
      path.resolve(__dirname, "../../../features", file),
      "utf8",
    );
    expect(source).toContain("PHONE_PAGE.");
  });
});
