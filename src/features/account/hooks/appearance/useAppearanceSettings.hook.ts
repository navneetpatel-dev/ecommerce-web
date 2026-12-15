"use client";

import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  isOwnThemeSession,
  saveThemePreferences,
  themePreferencesKey,
} from "@/shared/api/themePreferences.api";
import {
  COLOR_MODES,
  PERSONAL_ACCENTS,
  getPersonalTheme,
  resolveThemeMode,
  type ThemePreferences,
} from "@/shared/config/themePresets/personalThemes";
import type { RoleName } from "@/shared/constants/labels";
import { scopedThemeStyle } from "@/shared/context/themePaletteDom";
import { useSystemThemeMode } from "@/shared/hooks/theme/useSystemThemeMode.hook";
import { useThemePreferencesQuery } from "@/shared/hooks/theme/useThemePreferences.hook";

export function useAppearanceSettings(accountId: string, role: RoleName) {
  const [draft, setDraft] = useState<Partial<ThemePreferences>>({});
  const client = useQueryClient();
  const query = useThemePreferencesQuery(accountId, true);
  const systemMode = useSystemThemeMode();
  const key = themePreferencesKey(accountId);
  const mutation = useMutation({
    mutationFn: (preferences: Partial<ThemePreferences>) =>
      saveThemePreferences(accountId, preferences),
    onSuccess: (preferences) => {
      if (!isOwnThemeSession(accountId)) return;
      client.setQueryData(key, preferences);
      setDraft({});
      void client.invalidateQueries({ queryKey: key, exact: true });
    },
  });

  const saved = query.data;
  const colorMode = draft.colorMode ?? saved?.colorMode ?? "system";
  const accent = draft.accent ?? saved?.accent ?? "default";
  const mode = resolveThemeMode(colorMode, systemMode);
  const { label, tokens } = getPersonalTheme(role, mode, accent);
  const dirty = Boolean(
    saved && (colorMode !== saved.colorMode || accent !== saved.accent),
  );

  function changeMode(selection: string) {
    const value = COLOR_MODES.find((mode) => mode === selection);
    if (!value) return;
    mutation.reset();
    setDraft((current) => ({
      ...current,
      colorMode: value === saved?.colorMode ? undefined : value,
    }));
  }

  function changeAccent(selection: string) {
    const value = PERSONAL_ACCENTS.find((accent) => accent === selection);
    if (!value) return;
    mutation.reset();
    setDraft((current) => ({
      ...current,
      accent: value === saved?.accent ? undefined : value,
    }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dirty || mutation.isPending || !saved) return;
    const changes: Partial<ThemePreferences> = {};
    if (colorMode !== saved.colorMode) changes.colorMode = colorMode;
    if (accent !== saved.accent) changes.accent = accent;
    mutation.mutate(changes);
  }

  function retry() {
    void query.refetch();
  }

  return {
    colorMode,
    accent,
    mode,
    label,
    dirty,
    changeMode,
    changeAccent,
    submit,
    retry,
    isLoading: !saved && query.isPending,
    loadFailed: !saved && query.isError,
    pending: mutation.isPending,
    failed: mutation.isError,
    saved: mutation.isSuccess,
    previewStyle: scopedThemeStyle(tokens, mode),
  };
}
