import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, vi } from "vitest";
import type { CurrentUser } from "@/shared/api/types";
import { ThemePaletteProvider } from "@/shared/context/ThemePalette.context";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { AppearanceSection } from "../AppearanceSection.component";

const mocks = vi.hoisted(() => ({
  fetch: vi.fn(),
  save: vi.fn(),
  listeners: new Map<string, () => void>(),
  disconnect: vi.fn(),
}));

export const appearanceMocks = mocks;

vi.mock("@/shared/api/themePreferences.api", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("@/shared/api/themePreferences.api")>();
  return {
    ...original,
    fetchThemePreferences: mocks.fetch,
    saveThemePreferences: mocks.save,
  };
});

vi.mock("socket.io-client", () => ({
  io: () => ({
    on: (event: string, handler: () => void) =>
      mocks.listeners.set(event, handler),
    disconnect: mocks.disconnect,
  }),
}));

export const user = (
  role: CurrentUser["role"],
  id: string = role,
): CurrentUser => ({
  id,
  role,
  email: "fixture@example.invalid",
  name: "Fixture",
  vendorId: null,
  phone: null,
  emailVerified: true,
});

export function renderAppearance(account: CurrentUser) {
  useAuthStore.setState({ currentUser: account, accessToken: "token" });
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  render(
    <QueryClientProvider client={client}>
      <ThemePaletteProvider>
        <AppearanceSection />
      </ThemePaletteProvider>
    </QueryClientProvider>,
  );
  return client;
}

const scrollIntoView = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  "scrollIntoView",
);

beforeEach(() => {
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
    configurable: true,
    value: vi.fn(),
  });
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }),
  );
  mocks.fetch
    .mockReset()
    .mockResolvedValue({ colorMode: "system", accent: "default" });
  mocks.save.mockReset();
  mocks.listeners.clear();
  mocks.disconnect.mockClear();
});

afterEach(() => {
  cleanup();
  useAuthStore.setState({ currentUser: null, accessToken: null });
  document.documentElement.removeAttribute("style");
  document.documentElement.removeAttribute("data-theme");
  vi.unstubAllGlobals();
  if (scrollIntoView) {
    Object.defineProperty(
      HTMLElement.prototype,
      "scrollIntoView",
      scrollIntoView,
    );
  } else {
    Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
  }
});

export async function chooseOption(label: string, option: string) {
  const select = await screen.findByRole("combobox", { name: label });
  fireEvent.keyDown(select, { key: "Enter" });
  fireEvent.keyDown(await screen.findByRole("option", { name: option }), {
    key: "Enter",
  });
}
