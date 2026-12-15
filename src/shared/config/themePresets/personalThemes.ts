import { ROLES, type RoleName } from "@/shared/constants/labels";
import { getThemePalette } from "@/shared/config/theme.config";
import type { ColorModeTokens, ThemeMode } from "@/shared/types/theme.types";

export const COLOR_MODES = ["system", "light", "dark"] as const;
export const PERSONAL_ACCENTS = [
  "default",
  "cobalt",
  "sage",
  "brass",
  "plum",
] as const;

export type ColorModePreference = (typeof COLOR_MODES)[number];
export type PersonalAccent = (typeof PERSONAL_ACCENTS)[number];
type AccentColor = Exclude<PersonalAccent, "default">;

export interface ThemePreferences {
  colorMode: ColorModePreference;
  accent: PersonalAccent;
}

export const DEFAULT_THEME_PREFERENCES: ThemePreferences = {
  colorMode: "system",
  accent: "default",
};

const rolePalettes = {
  [ROLES.SUPER_ADMIN]: { palette: "cobalt-slate", accent: "cobalt" },
  [ROLES.VENDOR_OWNER]: { palette: "ivory-sage", accent: "sage" },
  [ROLES.CUSTOMER]: { palette: "ink-brass", accent: "brass" },
} as const;

interface ActionColors {
  brand: string;
  brandHover: string;
  brandPressed: string;
  onBrand: string;
  brandSubtle: string;
}

const actionColors = (
  brand: string,
  brandHover: string,
  brandPressed: string,
  onBrand: string,
  brandSubtle: string,
): ActionColors => ({ brand, brandHover, brandPressed, onBrand, brandSubtle });

const actions: Record<AccentColor, Record<ThemeMode, ActionColors>> = {
  cobalt: {
    light: actionColors("#33549C", "#28427C", "#1F3564", "#FFFFFF", "#E5EAF6"),
    dark: actionColors("#93AEED", "#A9C0F4", "#C0D1FA", "#101216", "#1C2438"),
  },
  sage: {
    light: actionColors("#4F6346", "#41523A", "#344330", "#FFFFFF", "#EEF2EA"),
    dark: actionColors("#A9C29A", "#BDD2AE", "#CCDCC0", "#111310", "#222B1F"),
  },
  brass: {
    light: actionColors("#795A23", "#65481C", "#523A15", "#FFFFFF", "#F8F4E9"),
    dark: actionColors("#D9B25E", "#E8C476", "#F2D58F", "#121113", "#2E2717"),
  },
  plum: {
    light: actionColors("#793A6A", "#663057", "#512446", "#FFFFFF", "#F4EAF2"),
    dark: actionColors("#E6A7D4", "#F0BBE2", "#F8CDED", "#221321", "#362437"),
  },
};

const surfaceAdjustments = {
  "cobalt-slate": {
    light: { lineStrong: "#7B8087" },
    dark: { lineStrong: "#747A85" },
  },
  "ivory-sage": {
    light: { lineStrong: "#7C8173" },
    dark: { inkFaint: "#999E92", lineStrong: "#767D70" },
  },
  "ink-brass": {
    light: { lineStrong: "#867E6F", surfaceRaised: "#FFFDF8" },
    dark: { inkFaint: "#A09A90", lineStrong: "#7F776E" },
  },
} as const;

const semanticColors = {
  light: {
    success: "#28583E",
    successSubtle: "#E5F0E8",
    warning: "#805006",
    warningSubtle: "#FFF0D6",
    danger: "#A13A32",
    dangerSubtle: "#F6E7E4",
    info: "#1D606D",
    infoSubtle: "#E2F0F2",
    disabledFill: "#EAE8E4",
    disabledText: "#62605B",
    overlay: "rgba(22, 21, 24, 0.55)",
  },
  dark: {
    success: "#A2D2AE",
    successSubtle: "#1C3025",
    warning: "#F1C275",
    warningSubtle: "#392A15",
    danger: "#FF9D93",
    dangerSubtle: "#3B2220",
    info: "#94D6E1",
    infoSubtle: "#172D34",
    disabledFill: "#303034",
    disabledText: "#ADA9AC",
    overlay: "rgba(0, 0, 0, 0.70)",
  },
};

export function supportsPersonalTheme(role: RoleName): boolean {
  return Object.hasOwn(rolePalettes, role);
}

export function resolveThemeMode(
  mode: ColorModePreference,
  system: ThemeMode,
): ThemeMode {
  return mode === "system" ? system : mode;
}

export function getPersonalTheme(
  role: RoleName,
  mode: ThemeMode,
  accent: PersonalAccent,
) {
  const base =
    rolePalettes[role as keyof typeof rolePalettes] ??
    rolePalettes[ROLES.CUSTOMER];
  const palette = getThemePalette(base.palette)!;
  const colors = actions[accent === "default" ? base.accent : accent][mode];
  return {
    label: palette.label,
    tokens: {
      ...palette.modes[mode],
      ...surfaceAdjustments[base.palette][mode],
      ...semanticColors[mode],
      ...colors,
    } satisfies ColorModeTokens & ActionColors,
  };
}
