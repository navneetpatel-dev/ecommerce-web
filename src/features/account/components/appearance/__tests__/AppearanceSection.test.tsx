import {
  appearanceMocks as mocks,
  chooseOption,
  renderAppearance,
  user,
} from "./appearanceTestSetup";
import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ROLES } from "@/shared/constants/labels";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { themePreferencesKey } from "@/shared/api/themePreferences.api";
import { accountSectionsForRole } from "../../../constants/layout";

describe("account appearance", () => {
  it.each([
    [ROLES.SUPER_ADMIN, "Super admin dashboard", "#33549C"],
    [ROLES.VENDOR_OWNER, "Vendor dashboard", "#4F6346"],
    [ROLES.CUSTOMER, "Storefront", "#795A23"],
  ] as const)(
    "offers %s their own theme and previews without saving",
    async (role, title, action) => {
      expect(
        accountSectionsForRole(role).map((section) => section.id),
      ).toContain("appearance");
      const account = user(role);
      renderAppearance(account);
      await screen.findByRole("combobox", { name: "Color mode" });
      expect(screen.getByText(title)).toBeVisible();
      const root = document.documentElement;
      expect(root.style.getPropertyValue("--brand")).toBe(action);

      await chooseOption("Color mode", "Dark");
      await chooseOption("Accent color", "Plum");
      expect(
        screen
          .getByRole("region", { name: "Theme preview" })
          .style.getPropertyValue("--brand"),
      ).toBe("#E6A7D4");
      expect(root.dataset.theme).toBe("light");
      expect(mocks.save).not.toHaveBeenCalled();

      mocks.save.mockImplementation(async () => {
        const saved = { colorMode: "dark", accent: "plum" };
        mocks.fetch.mockResolvedValue(saved);
        return saved;
      });
      fireEvent.click(screen.getByRole("button", { name: "Save preferences" }));
      expect(await screen.findByText("Preferences saved.")).toBeVisible();
      expect(mocks.save).toHaveBeenCalledWith(account.id, {
        colorMode: "dark",
        accent: "plum",
      });
      await waitFor(() => expect(root.dataset.theme).toBe("dark"));
      expect(root.style.getPropertyValue("--brand")).toBe("#E6A7D4");
    },
  );

  it("refetches a remote save and discards the prior account's theme on switch", async () => {
    const account = user(ROLES.CUSTOMER, "shopper-1");
    const other = user(ROLES.CUSTOMER, "shopper-2");
    renderAppearance(account);
    await screen.findByLabelText("Color mode");
    await waitFor(() =>
      expect(mocks.listeners.has("theme-preferences:changed")).toBe(true),
    );
    mocks.fetch.mockResolvedValueOnce({ colorMode: "dark", accent: "sage" });
    await act(async () => mocks.listeners.get("theme-preferences:changed")?.());
    await waitFor(() =>
      expect(document.documentElement.dataset.theme).toBe("dark"),
    );

    act(() => useAuthStore.getState().setSession("other-token", other));
    await waitFor(() =>
      expect(document.documentElement.dataset.theme).toBe("light"),
    );
    expect(mocks.fetch).toHaveBeenLastCalledWith(
      other.id,
      expect.any(AbortSignal),
    );
    expect(mocks.disconnect).toHaveBeenCalled();
  });

  it("follows native System changes and resynchronizes when a background page returns", async () => {
    const change = vi.fn();
    const media = {
      matches: false,
      addEventListener: change,
      removeEventListener: vi.fn(),
    };
    vi.mocked(window.matchMedia).mockReturnValue(
      media as unknown as MediaQueryList,
    );
    renderAppearance(user(ROLES.CUSTOMER));
    await screen.findByLabelText("Color mode");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(change).toHaveBeenCalledWith("change", expect.any(Function));

    media.matches = true;
    act(() => {
      for (const [, listener] of change.mock.calls) listener();
    });
    expect(document.documentElement.dataset.theme).toBe("dark");

    media.matches = false;
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(mocks.save).not.toHaveBeenCalled();
  });

  it("keeps failed drafts local and never loads another person's settings in support mode", async () => {
    const account = user(ROLES.CUSTOMER);
    const client = renderAppearance(account);
    await chooseOption("Color mode", "Dark");
    mocks.save.mockRejectedValue(new Error("Offline"));
    fireEvent.click(screen.getByRole("button", { name: "Save preferences" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Could not save",
    );
    expect(
      screen.getByRole("combobox", { name: "Color mode" }),
    ).toHaveTextContent("Dark");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(client.getQueryData(themePreferencesKey(account.id))).toEqual({
      colorMode: "system",
      accent: "default",
    });

    mocks.fetch.mockClear();
    act(() =>
      useAuthStore
        .getState()
        .setSession("support-token", { ...account, impersonatedBy: "admin" }),
    );
    expect(screen.queryByLabelText("Color mode")).toBeNull();
    expect(mocks.fetch).not.toHaveBeenCalled();
  });
});
