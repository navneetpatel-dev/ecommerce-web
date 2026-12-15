import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { STORAGE_KEYS } from "@/shared/constants/storage/storage";
import {
  FIRST_PAINT_THEME_ATTRIBUTE,
  THEME_BOOTSTRAP_SCRIPT,
  cacheFirstPaintTheme,
  readFirstPaintTheme,
} from "../themePresets/themeFirstPaint";
import { applyThemeToDocument } from "@/shared/context/themePaletteDom";
import { DEFAULT_PALETTE_ID, getThemePalette } from "../theme.config";

const root = document.documentElement;
const run = () => window.eval(THEME_BOOTSTRAP_SCRIPT);

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
});

afterEach(() => {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  localStorage.removeItem(STORAGE_KEYS.FIRST_PAINT_THEME);
  root.removeAttribute(FIRST_PAINT_THEME_ATTRIBUTE);
  root.removeAttribute("data-theme");
  root.removeAttribute("style");
  vi.unstubAllGlobals();
});

describe("account theme on first paint", () => {
  it("applies the signed-in account's saved mode and accent before hydration", () => {
    localStorage.setItem(
      STORAGE_KEYS.SESSION,
      JSON.stringify({ id: "vendor", role: "VENDOR_OWNER" }),
    );
    cacheFirstPaintTheme("vendor", "VENDOR_OWNER", {
      colorMode: "light",
      accent: "plum",
    });
    run();
    expect(root.dataset.theme).toBe("light");
    expect(root.style.getPropertyValue("--brand")).toBe("#793A6A");
    expect(readFirstPaintTheme("vendor", "VENDOR_OWNER")).toEqual({
      colorMode: "light",
      accent: "plum",
    });
  });

  it("uses the new account's defaults when the cached account differs", () => {
    localStorage.setItem(
      STORAGE_KEYS.SESSION,
      JSON.stringify({ id: "shopper-two", role: "CUSTOMER" }),
    );
    cacheFirstPaintTheme("shopper-one", "CUSTOMER", {
      colorMode: "light",
      accent: "plum",
    });
    run();
    expect(root.dataset.theme).toBe("dark");
    expect(root.style.getPropertyValue("--brand")).toBe("#D9B25E");
    expect(readFirstPaintTheme("shopper-two", "CUSTOMER")).toBeUndefined();
  });

  it("follows the device for guests and clears preloaded personal tokens after sign-out", () => {
    localStorage.setItem(
      STORAGE_KEYS.SESSION,
      JSON.stringify({ id: "admin", role: "SUPER_ADMIN" }),
    );
    cacheFirstPaintTheme("admin", "SUPER_ADMIN", {
      colorMode: "system",
      accent: "plum",
    });
    run();
    expect(root.dataset.theme).toBe("dark");
    expect(root.style.getPropertyValue("--on-brand")).toBe("#221321");

    applyThemeToDocument(
      getThemePalette(DEFAULT_PALETTE_ID)!.modes.dark,
      "dark",
    );
    expect(root.style.getPropertyValue("--on-brand")).toBe("");
    expect(root.hasAttribute(FIRST_PAINT_THEME_ATTRIBUTE)).toBe(false);

    localStorage.removeItem(STORAGE_KEYS.SESSION);
    root.removeAttribute("style");
    run();
    expect(root.dataset.theme).toBe("dark");
    expect(root.style.getPropertyValue("--brand")).toBe("");
  });
});
