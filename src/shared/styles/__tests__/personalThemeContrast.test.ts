import { describe, expect, it } from "vitest";
import { ROLE_VALUES } from "@/shared/constants/labels";
import {
  getPersonalTheme,
  PERSONAL_ACCENTS,
} from "@/shared/config/themePresets/personalThemes";

function luminance(color: string): number {
  const rgb = [1, 3, 5]
    .map((i) => parseInt(color.slice(i, i + 2), 16) / 255)
    .map((value) =>
      value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
    );
  return 0.2126 * rgb[0]! + 0.7152 * rgb[1]! + 0.0722 * rgb[2]!;
}

function contrast(a: string, b: string): number {
  const values = [luminance(a), luminance(b)];
  return (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
}

describe("approved personal themes", () => {
  for (const role of ROLE_VALUES) {
    for (const accent of PERSONAL_ACCENTS) {
      for (const mode of ["light", "dark"] as const) {
        it(`${role} ${mode} with ${accent} satisfies component contrast thresholds`, () => {
          const { tokens } = getPersonalTheme(role, mode, accent);
          const check = (
            fg: keyof typeof tokens,
            bg: keyof typeof tokens,
            min = 4.5,
          ) => {
            expect(
              contrast(tokens[fg], tokens[bg]),
              `${fg} on ${bg}`,
            ).toBeGreaterThanOrEqual(min);
          };
          for (const surface of [
            "paper",
            "surface",
            "surfaceRaised",
            "brandSubtle",
          ] as const) {
            for (const ink of ["ink", "inkMuted", "inkFaint", "brand"] as const)
              check(ink, surface);
            check("brand", surface, 3);
            check("lineStrong", surface, 3);
          }
          for (const action of ["brand", "brandHover", "brandPressed"] as const)
            check("onBrand", action);
          for (const tone of [
            "success",
            "warning",
            "danger",
            "info",
          ] as const) {
            check(tone, `${tone}Subtle`);
            check(tone, "surface");
            check("paper", tone);
          }
          check("disabledText", "disabledFill");
        });
      }
    }
  }
});
