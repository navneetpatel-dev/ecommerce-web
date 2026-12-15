import {
  DEFAULT_PALETTE_ID,
  getThemePalette,
} from "@/shared/config/theme.config";

const fallback = getThemePalette(DEFAULT_PALETTE_ID)!.modes.light;

/** Use the current action color and the resolved modal scrim for checkout. */
export function getRazorpayCheckoutTheme(): {
  color: string;
  backdrop_color: string;
} {
  if (typeof document === "undefined") {
    return { color: fallback.brand, backdrop_color: fallback.overlay };
  }

  const style = getComputedStyle(document.documentElement);
  return {
    color: style.getPropertyValue("--brand").trim() || fallback.brand,
    backdrop_color:
      style.getPropertyValue("--overlay").trim() || fallback.overlay,
  };
}
