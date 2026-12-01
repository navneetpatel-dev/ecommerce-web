import {
  act,
  cleanup,
  fireEvent,
  renderHook,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CurrentUser } from "@/shared/api/types";
import { useAuthStore } from "@/shared/stores/auth/auth.store";
import { authApi } from "../../../api/auth/auth.api";
import { useCurrentAccountRefresh } from "../useCurrentAccountRefresh.hook";
vi.mock("../../../api/auth/auth.api", () => ({ authApi: { me: vi.fn() } }));
const customer: CurrentUser = {
  id: "fixture-user",
  name: "Fixture",
  email: "fixture@example.invalid",
  phone: null,
  role: "CUSTOMER",
  vendorId: null,
  emailVerified: true,
  mustChangePassword: false,
};
const vendor: CurrentUser = {
  ...customer,
  role: "VENDOR_OWNER",
  vendorId: "fixture-store",
};
beforeEach(() => {
  vi.mocked(authApi.me).mockReset().mockResolvedValue(vendor);
  useAuthStore.setState({
    accessToken: "initial-token",
    currentUser: customer,
    authBootstrapped: true,
  });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  useAuthStore.setState({
    accessToken: null,
    currentUser: null,
    authBootstrapped: false,
  });
});
describe("current account refresh", () => {
  it("refreshes a promoted customer's role on focus", async () => {
    renderHook(() => useCurrentAccountRefresh());
    fireEvent.focus(window);
    await waitFor(() =>
      expect(useAuthStore.getState().currentUser?.role).toBe("VENDOR_OWNER"),
    );
    expect(useAuthStore.getState().currentUser?.vendorId).toBe("fixture-store");
  });
  it("cannot overwrite a newly completed password session with an older response", async () => {
    let resolve!: (user: CurrentUser) => void;
    vi.mocked(authApi.me).mockReturnValue(
      new Promise((done) => {
        resolve = done;
      }),
    );
    renderHook(() => useCurrentAccountRefresh());
    fireEvent.focus(window);
    act(() => useAuthStore.getState().setSession("new-token", customer));
    await act(async () => {
      resolve({ ...customer, mustChangePassword: true });
    });
    expect(useAuthStore.getState().currentUser?.mustChangePassword).toBe(false);
    expect(useAuthStore.getState().accessToken).toBe("new-token");
  });
  it("does not apply a response belonging to the previous signed-in identity", async () => {
    let resolve!: (user: CurrentUser) => void;
    vi.mocked(authApi.me).mockReturnValue(
      new Promise((done) => {
        resolve = done;
      }),
    );
    renderHook(() => useCurrentAccountRefresh());
    fireEvent.focus(window);
    act(() =>
      useAuthStore
        .getState()
        .setSession("other-token", { ...customer, id: "other-user" }),
    );
    await act(async () => {
      resolve(vendor);
    });
    expect(useAuthStore.getState().currentUser?.id).toBe("other-user");
  });
  it("skips hidden pages and impersonated sessions", () => {
    vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
    const hook = renderHook(() => useCurrentAccountRefresh());
    fireEvent.focus(window);
    expect(authApi.me).not.toHaveBeenCalled();
    hook.unmount();
    useAuthStore.setState({
      currentUser: { ...customer, impersonatedBy: "admin-fixture" },
    });
    renderHook(() => useCurrentAccountRefresh());
    fireEvent.focus(window);
    expect(authApi.me).not.toHaveBeenCalled();
  });
});
