import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.resolve(__dirname, "../..");
const read = (file: string) => readFileSync(path.join(root, file), "utf8");

/** What the store page draws itself. It must look like the user page, so it styles nothing inline. */
const FILES = [
  "pages/vendors/AdminVendorDetailPage.page.tsx",
  "pages/vendors/VendorStorefrontTab.component.tsx",
  "components/vendors/VendorStoreOverviewCard.component.tsx",
  "components/vendors/VendorAccountCard.component.tsx",
  "components/vendors/AdminVendorWorkspaceLinks.component.tsx",
  "components/vendors/VendorRelatedTab.component.tsx",
  "components/vendors/related/VendorRelatedCard.component.tsx",
  "components/vendors/VendorBankTab.component.tsx",
  "components/vendors/VendorBankAccount.component.tsx",
  "components/vendors/VendorKycTab.component.tsx",
  "components/vendors/AdminVendorDetailActions.component.tsx",
  "components/vendors/SuspendedSellerOrders/SuspendedSellerOrders.component.tsx",
];

/** Tabs that are a titled section: they use the shared section card, not their own. */
const SECTIONS = [
  "components/vendors/AdminVendorWorkspaceLinks.component.tsx",
  "components/vendors/VendorRelatedTab.component.tsx",
  "components/vendors/VendorBankTab.component.tsx",
  "components/vendors/VendorKycTab.component.tsx",
  "components/vendors/SuspendedSellerOrders/SuspendedSellerOrders.component.tsx",
];

describe("the store page's look", () => {
  it.each(FILES)("%s has no hard-coded class names", (file) => {
    expect(read(file)).not.toMatch(/className="/);
  });

  it.each(SECTIONS)("%s is built from the shared section card", (file) => {
    expect(read(file)).toContain("<AdminSectionCard");
  });
});
