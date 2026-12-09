import { describe, expect, it } from "vitest";
import {
  ABOVE_TAB_BAR_CLASS,
  ABOVE_TAB_BAR_GAP_CLASS,
  CONTENT_CLEARANCE_CLASS,
  MOBILE_TAB_BAR_HEIGHT_CLASS,
  MOBILE_TOAST_BOTTOM_CLASS,
} from "../mobileRails";
import { mobileTabBarStyles } from "@/shared/styles/layout/layout.styles";
import { toastStackStyles } from "@/shared/styles/notifications/toastStack.styles";

/**
 * `shared/` may not import from `features/` (Rule 15), so the rails that live in
 * features are covered by `scripts/check-safe-area-offsets.mjs` — it fails any
 * style module that hardcodes one of these offsets instead of using them.
 *
 * Rails above the tab bar measure from its height, while toasts sit over it.
 */
describe("mobile bottom rails", () => {
  it("defines the tab bar height once, at 3.5rem (min-h-14)", () => {
    expect(MOBILE_TAB_BAR_HEIGHT_CLASS).toBe("min-h-14");
    expect(mobileTabBarStyles.nav).toContain(MOBILE_TAB_BAR_HEIGHT_CLASS);
  });

  it("positions inset mobile toasts over the tab bar", () => {
    expect(toastStackStyles.viewport).toContain(MOBILE_TOAST_BOTTOM_CLASS);
    expect(toastStackStyles.viewport).not.toContain(ABOVE_TAB_BAR_GAP_CLASS);
    expect(toastStackStyles.viewport).toContain("max-md:flex-col");
    expect(toastStackStyles.viewport).toContain("pl-[max(1rem,");
    expect(toastStackStyles.viewport).toContain("pr-[max(1rem,");
  });

  it("carries the home-indicator inset in every offset it hands out", () => {
    for (const offset of [
      CONTENT_CLEARANCE_CLASS,
      ABOVE_TAB_BAR_CLASS,
      ABOVE_TAB_BAR_GAP_CLASS,
      MOBILE_TOAST_BOTTOM_CLASS,
    ]) {
      expect(offset).toContain("env(safe-area-inset-bottom,0px)");
    }
  });

  it("keeps the clearance and offsets above the bar, not through it", () => {
    expect(CONTENT_CLEARANCE_CLASS).toContain("3.5rem");
    expect(ABOVE_TAB_BAR_CLASS).toContain("3.5rem");
    expect(ABOVE_TAB_BAR_GAP_CLASS).toContain("4rem");
  });
});
