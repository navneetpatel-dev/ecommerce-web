import type { ColorModeTokens, ThemeMode } from "@/shared/types/theme.types";
import type { CSSProperties } from "react";

export function themeVariables(
  tokens: ColorModeTokens,
): Record<string, string> {
  return Object.fromEntries(
    Object.entries(tokens).map(([name, value]) => [
      `--${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`,
      value,
    ]),
  );
}

export function scopedThemeStyle(
  tokens: ColorModeTokens,
  mode: ThemeMode,
): CSSProperties {
  return { ...themeVariables(tokens), colorScheme: mode };
}

let appliedProperties = new Set<string>();

export function applyThemeToDocument(
  tokens: ColorModeTokens,
  mode: ThemeMode,
): void {
  const root = document.documentElement;
  const variables = themeVariables(tokens);
  const preloaded = root.getAttribute("data-theme-preloaded");
  if (preloaded) {
    for (const property of preloaded.split(" ")) {
      if (/^--[a-z-]+$/.test(property) && !Object.hasOwn(variables, property)) {
        root.style.removeProperty(property);
      }
    }
    root.removeAttribute("data-theme-preloaded");
  }
  for (const property of appliedProperties) {
    if (!Object.hasOwn(variables, property))
      root.style.removeProperty(property);
  }
  for (const [property, value] of Object.entries(variables)) {
    root.style.setProperty(property, value);
  }
  appliedProperties = new Set(Object.keys(variables));
  root.style.colorScheme = mode;
  root.setAttribute("data-theme", mode);
  for (const meta of document.querySelectorAll<HTMLMetaElement>(
    'meta[name="theme-color"]',
  )) {
    meta.content = tokens.paper;
  }
}
