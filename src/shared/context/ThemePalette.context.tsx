"use client";

import { useLayoutEffect, type ReactNode } from "react";
import {
  DEFAULT_PALETTE_ID,
  getThemePalette,
} from "@/shared/config/theme.config";
import {
  DEFAULT_THEME_PREFERENCES,
  getPersonalTheme,
  resolveThemeMode,
} from "@/shared/config/themePresets/personalThemes";
import { useSystemThemeMode } from "@/shared/hooks/theme/useSystemThemeMode.hook";
import { useThemePreferences } from "@/shared/hooks/theme/useThemePreferences.hook";
import {
  FIRST_PAINT_THEME_ATTRIBUTE,
  cacheFirstPaintTheme,
  clearFirstPaintTheme,
  readFirstPaintTheme,
} from "@/shared/config/themePresets/themeFirstPaint";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { applyThemeToDocument } from "./themePaletteDom";

const guestTheme = getThemePalette(DEFAULT_PALETTE_ID)!;

export function ThemePaletteProvider({ children }: { children: ReactNode }) {
  const systemMode = useSystemThemeMode();
  const { account, preferences } = useThemePreferences();
  const authBootstrapped = useAuthStore((state) => state.authBootstrapped);
  const role = account?.role;
  const accountId = account?.id;

  useLayoutEffect(() => {
    if (
      !authBootstrapped &&
      !accountId &&
      document.documentElement.hasAttribute(FIRST_PAINT_THEME_ATTRIBUTE)
    )
      return;
    const cached =
      accountId && role ? readFirstPaintTheme(accountId, role) : undefined;
    const selection = preferences ?? cached ?? DEFAULT_THEME_PREFERENCES;
    const mode = resolveThemeMode(selection.colorMode, systemMode);
    const tokens = role
      ? getPersonalTheme(role, mode, selection.accent).tokens
      : guestTheme.modes[mode];
    applyThemeToDocument(tokens, mode);
    if (accountId && role && preferences)
      cacheFirstPaintTheme(accountId, role, preferences);
    if (authBootstrapped && !accountId) clearFirstPaintTheme();
  }, [accountId, authBootstrapped, preferences, role, systemMode]);

  return children;
}
