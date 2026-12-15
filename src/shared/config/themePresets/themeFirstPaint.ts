import { STORAGE_KEYS } from "@/shared/constants/storage/storage";
import { ROLE_VALUES, type RoleName } from "@/shared/constants/labels";
import {
  COLOR_MODES,
  PERSONAL_ACCENTS,
  getPersonalTheme,
  type ThemePreferences,
} from "./personalThemes";
import { themeVariables } from "@/shared/context/themePaletteDom";

export const FIRST_PAINT_THEME_ATTRIBUTE = "data-theme-preloaded";

export function readFirstPaintTheme(
  accountId: string,
  role: RoleName,
): ThemePreferences | undefined {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.FIRST_PAINT_THEME) ?? "null",
    );
    if (saved?.accountId !== accountId || saved.role !== role) return;
    const colorMode = COLOR_MODES.find((mode) => mode === saved.colorMode);
    const accent = PERSONAL_ACCENTS.find((value) => value === saved.accent);
    if (colorMode && accent) return { colorMode, accent };
  } catch {
    // A blocked or invalid browser cache cannot change the account's saved theme.
  }
}

export function cacheFirstPaintTheme(
  accountId: string,
  role: RoleName,
  preferences: ThemePreferences,
): void {
  try {
    localStorage.setItem(
      STORAGE_KEYS.FIRST_PAINT_THEME,
      JSON.stringify({ accountId, role, ...preferences }),
    );
  } catch {
    // The server preference remains authoritative.
  }
}

export function clearFirstPaintTheme(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.FIRST_PAINT_THEME);
  } catch {
    // Storage may be disabled.
  }
}

const modes = ["light", "dark"] as const;
const accents = PERSONAL_ACCENTS.filter((accent) => accent !== "default");

const bases = Object.fromEntries(
  ROLE_VALUES.map((role) => [
    role,
    Object.fromEntries(
      modes.map((mode) => [
        mode,
        themeVariables(getPersonalTheme(role, mode, "default").tokens),
      ]),
    ),
  ]),
);

const actionKeys = [
  "--brand",
  "--brand-hover",
  "--brand-pressed",
  "--on-brand",
  "--brand-subtle",
];
const overrides = Object.fromEntries(
  accents.map((accent) => [
    accent,
    Object.fromEntries(
      modes.map((mode) => {
        const all = themeVariables(
          getPersonalTheme("CUSTOMER", mode, accent).tokens,
        );
        return [
          mode,
          Object.fromEntries(actionKeys.map((key) => [key, all[key]])),
        ];
      }),
    ),
  ]),
);

// Only precomputed theme values reach style properties. Storage supplies account and preset IDs.
export const THEME_BOOTSTRAP_SCRIPT = `
(function () {
  var root = document.documentElement;
  var mode = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  try {
    var user = JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEYS.SESSION)}) || 'null');
    var saved = JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEYS.FIRST_PAINT_THEME)}) || 'null');
    var bases = ${JSON.stringify(bases)};
    var overrides = ${JSON.stringify(overrides)};
    var own = Object.prototype.hasOwnProperty;
    if (user && !user.impersonatedBy && own.call(bases, user.role)) {
      var match = saved && saved.accountId === user.id && saved.role === user.role;
      if (match && (saved.colorMode === 'dark' || saved.colorMode === 'light')) mode = saved.colorMode;
      var base = bases[user.role][mode];
      var selected = match && own.call(overrides, saved.accent) ? overrides[saved.accent][mode] : {};
      var values = Object.assign({}, base, selected);
      Object.keys(values).forEach(function (key) {
        root.style.setProperty(key, values[key]);
      });
      root.setAttribute('${FIRST_PAINT_THEME_ATTRIBUTE}', Object.keys(values).join(' '));
    }
  } catch (_) {}
  root.style.colorScheme = mode;
  root.setAttribute('data-theme', mode);
})();
`;
